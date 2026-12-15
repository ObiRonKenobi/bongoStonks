$ErrorActionPreference = 'Stop'
if ($env:RUNNER_ENVIRONMENT -ne 'github-hosted') {
    throw 'Run this installation check only on a disposable GitHub runner.'
}

$dir = Join-Path $env:LOCALAPPDATA 'bongoStonks'
$exe = Join-Path $dir 'bongo-stonks.exe'
$setup = Start-Process .\bongoStonks_x64-setup.exe -ArgumentList '/S' -Wait -PassThru
if ($setup.ExitCode -ne 0 -or !(Test-Path $exe)) { throw "Setup failed: $($setup.ExitCode)" }

Add-Type @'
using System;
using System.Runtime.InteropServices;
public class WidgetTest {
    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    public static extern IntPtr FindWindow(string cls, string title);
    [DllImport("user32.dll")]
    public static extern bool IsWindowVisible(IntPtr hwnd);
    [DllImport("user32.dll")]
    public static extern bool PostMessage(IntPtr hwnd, uint msg, IntPtr w, IntPtr l);
}
'@
function Wait-Window([string]$Title) {
    $timeout = [DateTime]::Now.AddSeconds(30)
    do {
        $handle = [WidgetTest]::FindWindow($null, $Title)
        if ([WidgetTest]::IsWindowVisible($handle)) { return $handle }
        Start-Sleep -Milliseconds 200
    } while ([DateTime]::Now -lt $timeout)
    throw "Window did not appear: $Title"
}

$app = Start-Process $exe -PassThru
$widget = Wait-Window 'bongoStonks'
$other = Start-Process $exe -PassThru
if (!$other.WaitForExit(15000)) { throw 'Second instance did not exit' }
$settings = Wait-Window 'bongoStonks · Settings'
[void][WidgetTest]::PostMessage($settings, 0x10, 0, 0)
if ($app.WaitForExit(1000)) { throw 'Closing Settings killed the widget' }
[void][WidgetTest]::PostMessage($widget, 0x10, 0, 0)
if (!$app.WaitForExit(15000)) { throw 'Widget did not quit' }
Start-Process "$dir\uninstall.exe" -ArgumentList '/S' -Wait
if (Test-Path $exe) { throw 'Uninstall left the application behind' }
