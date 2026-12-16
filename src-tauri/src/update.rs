//! Manual update check against the latest public GitHub release. Nothing installs
//! automatically: the user chooses to open the download.
use serde::Serialize;
use serde_json::Value;
use std::time::Duration;

const LATEST_RELEASE: &str = "https://api.github.com/repos/ObiRonKenobi/bongoStonks/releases/latest";
const DOWNLOAD_PREFIX: &str = "https://github.com/ObiRonKenobi/bongoStonks/releases/download/";
const WINDOWS_ASSET: &str = "bongoStonks_x64-setup.exe";
const LINUX_ASSET: &str = "bongoStonks_x86_64.AppImage";

/// The release file this build can open. Both names must stay stable across releases.
pub fn asset_name(windows: bool) -> &'static str {
    if windows {
        WINDOWS_ASSET
    } else {
        LINUX_ASSET
    }
}

fn current_asset() -> &'static str {
    asset_name(cfg!(windows))
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct UpdateInfo {
    pub current: String,
    pub latest: Option<String>,
    /// upToDate | available | noDownload | offline | rateLimited | error
    pub status: &'static str,
    pub url: Option<String>,
}

impl UpdateInfo {
    fn new(status: &'static str, latest: Option<String>, url: Option<String>) -> Self {
        Self {
            current: env!("CARGO_PKG_VERSION").into(),
            latest,
            status,
            url,
        }
    }

    pub fn failed() -> Self {
        Self::new("error", None, None)
    }
}

pub fn parse_version(text: &str) -> Option<[u64; 3]> {
    let mut parts = text.trim().trim_start_matches('v').split('.');
    let mut out = [0u64; 3];
    for slot in out.iter_mut() {
        *slot = parts.next()?.parse().ok()?;
    }
    if parts.next().is_some() {
        return None;
    }
    Some(out)
}

struct Verdict {
    status: &'static str,
    latest: Option<String>,
    url: Option<String>,
}

impl Verdict {
    fn plain(status: &'static str) -> Self {
        Self { status, latest: None, url: None }
    }
}

/// Decide from a latest-release payload which file this platform should offer.
fn verdict(body: &Value, current: [u64; 3], asset: &str) -> Verdict {
    let Some(tag) = body["tag_name"].as_str() else {
        return Verdict::plain("error");
    };
    let Some(latest) = parse_version(tag) else {
        return Verdict::plain("error");
    };
    let latest_text = tag.trim_start_matches('v').to_string();
    if latest <= current {
        return Verdict { status: "upToDate", latest: Some(latest_text), url: None };
    }
    let url = body["assets"]
        .as_array()
        .and_then(|assets| assets.iter().find(|asset_json| asset_json["name"].as_str() == Some(asset)))
        .and_then(|asset_json| asset_json["browser_download_url"].as_str())
        .filter(|url| url.starts_with(DOWNLOAD_PREFIX))
        .map(str::to_owned);
    Verdict {
        status: if url.is_some() { "available" } else { "noDownload" },
        latest: Some(latest_text),
        url,
    }
}

pub fn check() -> UpdateInfo {
    let response = ureq::get(LATEST_RELEASE)
        .set("User-Agent", concat!("bongoStonks/", env!("CARGO_PKG_VERSION")))
        .set("Accept", "application/vnd.github+json")
        .timeout(Duration::from_secs(10))
        .call();
    let body: Value = match response {
        Ok(reply) => match reply.into_json() {
            Ok(body) => body,
            Err(_) => return UpdateInfo::failed(),
        },
        Err(ureq::Error::Status(403 | 429, _)) => return UpdateInfo::new("rateLimited", None, None),
        Err(ureq::Error::Status(_, _)) => return UpdateInfo::failed(),
        Err(ureq::Error::Transport(_)) => return UpdateInfo::new("offline", None, None),
    };

    let Some(current) = parse_version(env!("CARGO_PKG_VERSION")) else {
        return UpdateInfo::failed();
    };
    let result = verdict(&body, current, current_asset());
    UpdateInfo::new(result.status, result.latest, result.url)
}

/// Open a verified bongoStonks release download in the default browser.
pub fn open_download(url: &str) -> Result<(), String> {
    if !url.starts_with(DOWNLOAD_PREFIX) {
        return Err("Unexpected download link.".into());
    }
    let launched = if cfg!(windows) {
        std::process::Command::new("rundll32")
            .args(["url.dll,FileProtocolHandler", url])
            .spawn()
    } else {
        std::process::Command::new("xdg-open").arg(url).spawn()
    };
    launched.map(|_| ()).map_err(|err| err.to_string())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn versions_compare_numerically() {
        assert_eq!(parse_version("v0.10.1"), Some([0, 10, 1]));
        assert!(parse_version("0.10.0") > parse_version("0.9.9"));
        assert_eq!(parse_version("0.2"), None);
        assert_eq!(parse_version("0.2.0.1"), None);
    }

    fn release(version: &str) -> Value {
        serde_json::json!({
            "tag_name": format!("v{version}"),
            "assets": [
                {
                    "name": WINDOWS_ASSET,
                    "browser_download_url": format!("{DOWNLOAD_PREFIX}v{version}/{WINDOWS_ASSET}")
                },
                {
                    "name": LINUX_ASSET,
                    "browser_download_url": format!("{DOWNLOAD_PREFIX}v{version}/{LINUX_ASSET}")
                }
            ]
        })
    }

    #[test]
    fn each_platform_offers_its_own_release_file() {
        let body = release("0.3.0");
        let windows = verdict(&body, [0, 2, 3], asset_name(true));
        let linux = verdict(&body, [0, 2, 3], asset_name(false));
        assert_eq!(windows.status, "available");
        assert!(windows.url.unwrap().ends_with(WINDOWS_ASSET));
        assert_eq!(linux.status, "available");
        assert!(linux.url.unwrap().ends_with(LINUX_ASSET));
    }

    #[test]
    fn a_release_without_this_platforms_file_is_reported_as_such() {
        let body = serde_json::json!({
            "tag_name": "v0.3.0",
            "assets": [{ "name": WINDOWS_ASSET, "browser_download_url": "https://example.com/x.exe" }]
        });
        assert_eq!(verdict(&body, [0, 2, 3], LINUX_ASSET).status, "noDownload");
    }

    #[test]
    fn current_and_older_tags_need_no_download() {
        assert_eq!(verdict(&release("0.2.3"), [0, 2, 3], LINUX_ASSET).status, "upToDate");
        assert_eq!(verdict(&release("0.1.9"), [0, 2, 3], LINUX_ASSET).status, "upToDate");
    }

    #[test]
    fn unexpected_or_missing_data_never_produces_a_link() {
        let elsewhere = serde_json::json!({
            "tag_name": "v0.3.0",
            "assets": [{ "name": LINUX_ASSET, "browser_download_url": "https://example.com/x.AppImage" }]
        });
        assert_eq!(verdict(&elsewhere, [0, 2, 3], LINUX_ASSET).status, "noDownload");
        assert_eq!(verdict(&serde_json::json!({}), [0, 2, 3], LINUX_ASSET).status, "error");
        assert_eq!(verdict(&serde_json::json!({ "tag_name": "nightly" }), [0, 2, 3], LINUX_ASSET).status, "error");
    }
}
