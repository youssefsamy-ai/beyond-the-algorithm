# Publishes every change in this folder to GitHub (and so to GitHub Pages).
# Run from the website folder:   .\publish            or   .\publish "what I changed"
param([string]$Message = "")

$ErrorActionPreference = "Continue"
Set-Location (Split-Path $PSScriptRoot -Parent)

# First run only: connect this folder to your GitHub repository.
$remote = git remote get-url origin 2>$null
if (-not $remote) {
    Write-Host "This folder is not connected to GitHub yet." -ForegroundColor Yellow
    $url = Read-Host "Paste your repository URL (e.g. https://github.com/USERNAME/beyond-the-algorithm.git)"
    if (-not $url) { Write-Host "No URL given. Nothing was published." -ForegroundColor Red; exit 1 }
    git remote add origin $url.Trim()
}

git add -A
$changes = git status --porcelain
if (-not $changes) {
    Write-Host "No changes to publish." -ForegroundColor Cyan
} else {
    if (-not $Message) { $Message = "Update website " + (Get-Date -Format "yyyy-MM-dd HH:mm") }
    git commit -q -m $Message
    if ($LASTEXITCODE -ne 0) { Write-Host "Commit failed. Nothing was published." -ForegroundColor Red; exit 1 }
    Write-Host ("Saved: " + $Message) -ForegroundColor Green
}

git push -u origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "Upload failed. Check your internet connection and GitHub sign-in, then run .\publish again." -ForegroundColor Red
    exit 1
}

$url = (git remote get-url origin) -replace '\.git$', ''
if ($url -match 'github\.com[/:]([^/]+)/([^/]+)$') {
    Write-Host ("Uploaded. The live site updates in 1-2 minutes: https://" + $Matches[1].ToLower() + ".github.io/" + $Matches[2] + "/") -ForegroundColor Green
} else {
    Write-Host "Uploaded." -ForegroundColor Green
}
