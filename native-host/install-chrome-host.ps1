# Installs the Heptabase Web Creeper native messaging host for Google Chrome (Windows).
# Usage:  powershell -ExecutionPolicy Bypass -File .\native-host\install-chrome-host.ps1 [extension-id]
$ErrorActionPreference = "Stop"

$HostName = "com.firewatersmithy.heptabase_creeper"
$DefaultExtId = "gipnkngdjjhddpkddbifbbppaiidoane"
$ExtId = if ($args.Count -ge 1 -and $args[0]) { $args[0] } else { $DefaultExtId }

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$HostJs = Join-Path $ScriptDir "heptabase_creeper_host.js"

$Node = (Get-Command node -ErrorAction SilentlyContinue)
if (-not $Node) {
    Write-Error "node not found. Please install Node.js first (https://nodejs.org)."
    exit 1
}
$NodePath = $Node.Source

$InstallDir = Join-Path $env:LOCALAPPDATA "HeptabaseWebCreeper"
New-Item -ItemType Directory -Force -Path $InstallDir | Out-Null
Copy-Item -Force $HostJs (Join-Path $InstallDir "heptabase_creeper_host.js")

# Chrome launches the host directly; a .bat wrapper runs it through Node.
$Wrapper = Join-Path $InstallDir "heptabase_creeper_host.bat"
$HostJsInstalled = Join-Path $InstallDir "heptabase_creeper_host.js"
"@echo off`r`n`"$NodePath`" `"$HostJsInstalled`" %*" | Set-Content -Path $Wrapper -Encoding ASCII

# The native messaging manifest. On Windows its location is arbitrary; the
# registry key below is what Chrome actually reads. Build the JSON by hand so
# allowed_origins is always an array (ConvertTo-Json flattens single-element
# arrays to a scalar on Windows PowerShell 5.1) and paths are escaped.
$ManifestPath = Join-Path $InstallDir "$HostName.json"
$WrapperJson = $Wrapper -replace '\\', '\\'
$manifestJson = @"
{
    "name": "$HostName",
    "description": "Heptabase Web Creeper native messaging host",
    "path": "$WrapperJson",
    "type": "stdio",
    "allowed_origins": ["chrome-extension://$ExtId/"]
}
"@
$manifestJson | Set-Content -Path $ManifestPath -Encoding UTF8

# Register the manifest for Chrome (current user). "(default)" is the key's
# default value, which is the path Chrome looks up.
$RegKey = "HKCU:\Software\Google\Chrome\NativeMessagingHosts\$HostName"
New-Item -Path $RegKey -Force | Out-Null
Set-ItemProperty -Path $RegKey -Name "(default)" -Value $ManifestPath

Write-Host "Installed native messaging host:"
Write-Host "  host:     $Wrapper"
Write-Host "  manifest: $ManifestPath"
Write-Host "  registry: $RegKey"
Write-Host "  allowed extension: $ExtId"
Write-Host "Restart Chrome for the change to take effect."
