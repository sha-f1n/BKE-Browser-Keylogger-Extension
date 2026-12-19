$ErrorActionPreference = "Stop"

$zipUrl = "https://github.com/sha-f1n/BKE-Browser-Keylogger-Extension/archive/refs/heads/main.zip"
$zipPath = "$env:TEMP\bke.zip"
$installPath = "$env:USERPROFILE\BKE"
$tempPath = "$env:TEMP\bke-extract"

Write-Host "Downloading BKE..."
Invoke-WebRequest -Uri $zipUrl -OutFile $zipPath

Write-Host "Extracting files..."
Expand-Archive -Path $zipPath -DestinationPath $tempPath -Force

$sourcePath = Join-Path $tempPath "BKE-Browser-Keylogger-Extension-main"

if (Test-Path $installPath) {
    Remove-Item $installPath -Recurse -Force
}

Move-Item -Path $sourcePath -Destination $installPath

Remove-Item $zipPath -Force
Remove-Item $tempPath -Recurse -Force

Write-Host ""
Write-Host "BKE downloaded successfully."
Write-Host "Folder location: $installPath"
