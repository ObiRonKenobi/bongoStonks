$ErrorActionPreference = 'Stop'
if ($env:RUNNER_ENVIRONMENT -ne 'github-hosted') {
    throw 'Run this installation check only on a disposable GitHub runner.'
}

$dir = Join-Path $env:LOCALAPPDATA 'bongoStonks'
$exe = Join-Path $dir 'bongo-stonks.exe'
# Upgrade path: the previously published installer must be replaced in place by this build.
$previous = Join-Path $env:RUNNER_TEMP 'bongoStonks_v0.2.2-setup.exe'
Invoke-WebRequest 'https://github.com/ObiRonKenobi/bongoStonks/releases/download/v0.2.2/bongoStonks_x64-setup.exe' -OutFile $previous
$old = Start-Process $previous -ArgumentList '/S' -Wait -PassThru
if ($old.ExitCode -ne 0 -or !(Test-Path $exe)) { throw "Previous setup failed: $($old.ExitCode)" }

$setup = Start-Process .\bongoStonks_x64-setup.exe -ArgumentList '/S' -Wait -PassThru
if ($setup.ExitCode -ne 0 -or !(Test-Path $exe)) { throw "Upgrade setup failed: $($setup.ExitCode)" }

Add-Type @'
using System;
using System.Runtime.InteropServices;
public class WidgetTest {
    private delegate bool Visitor(IntPtr hwnd, IntPtr context);
    [DllImport("user32.dll")]
    static extern bool EnumWindows(Visitor visitor, IntPtr context);
    [DllImport("user32.dll")]
    static extern uint GetWindowThreadProcessId(IntPtr hwnd, out uint id);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    static extern int GetWindowText(IntPtr hwnd, System.Text.StringBuilder title, int size);
    [DllImport("user32.dll")]
    static extern bool IsWindowVisible(IntPtr hwnd);
    [DllImport("user32.dll")]
    public static extern bool PostMessage(IntPtr hwnd, uint msg, IntPtr w, IntPtr l);
    public static IntPtr Find(uint pid, string title, bool report) {
        IntPtr result = IntPtr.Zero;
        EnumWindows((hwnd, ctx) => {
            GetWindowThreadProcessId(hwnd, out uint owner);
            if (owner != pid) return true;
            var text = new System.Text.StringBuilder(256);
            GetWindowText(hwnd, text, 256);
            bool shown = IsWindowVisible(hwnd);
            if (report) Console.WriteLine("Window: {0}, visible: {1}", text, shown);
            if (shown && text.ToString() == title) result = hwnd;
            return true;
        }, IntPtr.Zero);
        return result;
    }
}
'@
function Wait-Window([string]$Title) {
    $timeout = [DateTime]::Now.AddSeconds(30)
    do {
        if ($app.HasExited) { throw "App exited before $Title appeared (exit $($app.ExitCode))" }
        $handle = [WidgetTest]::Find($app.Id, $Title, $false)
        if ($handle -ne [IntPtr]::Zero) { return $handle }
        Start-Sleep -Milliseconds 200
    } while ([DateTime]::Now -lt $timeout)
    [void][WidgetTest]::Find($app.Id, $Title, $true)
    throw "Window did not appear: $Title"
}

$app = Start-Process $exe -PassThru
$widget = Wait-Window 'bongoStonks'
$other = Start-Process $exe -PassThru
if (!$other.WaitForExit(15000)) { throw 'Second instance did not exit' }
$settings = Wait-Window 'bongoStonks · Settings'
[void][WidgetTest]::PostMessage($settings, 0x10, 0, 0)
if ($app.WaitForExit(1000)) { throw 'Closing Settings killed the widget' }
if ([WidgetTest]::Find($app.Id, 'bongoStonks · Settings', $false) -ne [IntPtr]::Zero) {
    throw 'Settings did not close'
}
[void][WidgetTest]::PostMessage($widget, 0x10, 0, 0)
if (!$app.WaitForExit(15000)) { throw 'Widget did not quit' }
Start-Process "$dir\uninstall.exe" -ArgumentList '/S' -Wait
if (Test-Path $exe) { throw 'Uninstall left the application behind' }
