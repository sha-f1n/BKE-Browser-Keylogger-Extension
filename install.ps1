
$ErrorActionPreference = "Stop"

$zipUrl = "https://github.com/sha-f1n/BKE-Browser-Keylogger-Extension/archive/refs/heads/main.zip"
$zipPath = "$env:TEMP\bke.zip"
$installPath = "$env:USERPROFILE\BKE"

Write-Host "Downloading BKE..."

Invoke-WebRequest -Uri $zipUrl -OutFile $zipPath

Write-Host "Extracting files..."

if (Test-Path $installPath) {
    Remove-Item $installPath -Recurse -Force
}

Expand-Archive -Path $zipPath -DestinationPath $installPath -Force

$extensionPath = Join-Path $installPath "BKE-Browser-Keylogger-Extension-main"

Write-Host "Opening browser extension pages..."

$browserPages = @(
    "chrome://extensions",
    "brave://extensions",
    "edge://extensions"
)

foreach ($page in $browserPages) {
    Start-Process $page
}

Write-Host ""
Write-Host "BKE downloaded successfully."
Write-Host "Extension folder: $extensionPath"
Write-Host "Use Load unpacked to select the extension folder."
