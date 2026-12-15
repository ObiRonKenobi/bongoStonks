//! Manual update check against the latest public GitHub release. Nothing installs
//! automatically: the user chooses to open the download.
use serde::Serialize;
use serde_json::Value;
use std::time::Duration;

const LATEST_RELEASE: &str = "https://api.github.com/repos/ObiRonKenobi/bongoStonks/releases/latest";
const DOWNLOAD_PREFIX: &str = "https://github.com/ObiRonKenobi/bongoStonks/releases/download/";
#[cfg(windows)]
const ASSET: &str = "bongoStonks_x64-setup.exe";
#[cfg(not(windows))]
const ASSET: &str = "bongoStonks_x86_64.AppImage";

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

    let Some(tag) = body["tag_name"].as_str() else {
        return UpdateInfo::failed();
    };
    let (Some(current), Some(latest)) = (parse_version(env!("CARGO_PKG_VERSION")), parse_version(tag)) else {
        return UpdateInfo::failed();
    };
    let latest_text = tag.trim_start_matches('v').to_string();
    if latest <= current {
        return UpdateInfo::new("upToDate", Some(latest_text), None);
    }

    let url = body["assets"]
        .as_array()
        .and_then(|assets| assets.iter().find(|asset| asset["name"].as_str() == Some(ASSET)))
        .and_then(|asset| asset["browser_download_url"].as_str())
        .filter(|url| url.starts_with(DOWNLOAD_PREFIX))
        .map(str::to_owned);
    match url {
        Some(url) => UpdateInfo::new("available", Some(latest_text), Some(url)),
        None => UpdateInfo::new("noDownload", Some(latest_text), None),
    }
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
}
