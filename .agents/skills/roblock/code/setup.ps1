# roblock: first-time setup on Windows. Safe to run again (skips what is already installed).
# Run:  powershell -ExecutionPolicy Bypass -File setup.ps1        (or double-click setup.bat)
#       add -Check to only report what is missing, without installing anything.
param([switch]$Check)
$ErrorActionPreference = 'Continue'
Set-Location $PSScriptRoot

function Update-PathNow {
  $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
}
function Test-Cmd($name) { [bool](Get-Command $name -ErrorAction SilentlyContinue) }
function Get-PyCmd {
  foreach ($c in @('py', 'python')) {
    if (Test-Cmd $c) {
      $v = & $c --version 2>$null
      if ($v -match 'Python 3') { return $c }
    }
  }
  return $null
}

$missing = @()
if (-not (Test-Cmd 'node')) { $missing += 'node' }
if (-not (Test-Cmd 'ffmpeg')) { $missing += 'ffmpeg' }
$py = Get-PyCmd
if (-not $py) { $missing += 'python' }
$pyMods = @()
if ($py) {
  foreach ($m in @('numpy', 'PIL', 'whisper', 'edge_tts')) {
    & $py -c "import $m" 2>$null
    if ($LASTEXITCODE -ne 0) { $pyMods += $m }
  }
}
$npmOk = Test-Path 'node_modules/remotion'

Write-Host '== roblock setup check =='
Write-Host ("Node.js      : " + $(if ($missing -contains 'node') { 'MISSING' } else { (node --version) }))
Write-Host ("ffmpeg       : " + $(if ($missing -contains 'ffmpeg') { 'MISSING' } else { 'ok' }))
Write-Host ("Python 3     : " + $(if ($py) { (& $py --version) } else { 'MISSING' }))
Write-Host ("Python libs  : " + $(if ($pyMods.Count) { 'MISSING ' + ($pyMods -join ', ') } else { 'ok' }))
Write-Host ("npm packages : " + $(if ($npmOk) { 'ok' } else { 'MISSING' }))
if ($Check) {
  if ($missing.Count -or $pyMods.Count -or -not $npmOk) { Write-Host 'RESULT: NOT READY'; exit 1 } else { Write-Host 'RESULT: READY'; exit 0 }
}

if ($missing.Count) {
  if (-not (Test-Cmd 'winget')) { Write-Host 'winget not found. Install "App Installer" from the Microsoft Store, then run this again.'; exit 1 }
  $ids = @{ node = 'OpenJS.NodeJS.LTS'; ffmpeg = 'Gyan.FFmpeg'; python = 'Python.Python.3.12' }
  foreach ($m in $missing) {
    Write-Host "== installing $m =="
    winget install --id $ids[$m] -e --silent --accept-package-agreements --accept-source-agreements
  }
  Update-PathNow
  $py = Get-PyCmd
}

if ($py) {
  Write-Host '== Python libraries (numpy, pillow, openai-whisper, edge-tts) =='
  & $py -m pip install --upgrade pip --quiet
  & $py -m pip install numpy pillow openai-whisper edge-tts
} else { Write-Host 'Python still not found: close this window, open a new one and run setup again.' }

if (Test-Cmd 'npm') {
  if (-not (Test-Path 'node_modules/remotion')) { Write-Host '== npm install (a few minutes) =='; npm install --no-audit --no-fund }
} else { Write-Host 'Node.js still not found: close this window, open a new one and run setup again.' }

Write-Host ''
& $PSCommandPath -Check
