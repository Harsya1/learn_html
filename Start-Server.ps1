<#
Simple PowerShell script to start a local static server for this project.
Usage: Right-click -> Run with PowerShell or run in PowerShell: .\Start-Server.ps1
Requires Python 3 (python or py) on PATH. Opens http://localhost:8000 in default browser.
#>

Push-Location $PSScriptRoot
$port = 8000

# prefer `python`, fallback to `py`
if (Get-Command python -ErrorAction SilentlyContinue) {
    Write-Host "Starting server with python on port $port..."
    Start-Process -NoNewWindow -FilePath "python" -ArgumentList "-m","http.server",$port
    Start-Sleep -Milliseconds 300
    Start-Process "http://localhost:$port"
} elseif (Get-Command py -ErrorAction SilentlyContinue) {
    Write-Host "Starting server with py on port $port..."
    Start-Process -NoNewWindow -FilePath "py" -ArgumentList "-3","-m","http.server",$port
    Start-Sleep -Milliseconds 300
    Start-Process "http://localhost:$port"
} else {
    Write-Host "Python not found. Install Python 3 or use an alternative server (npm http-server)." -ForegroundColor Yellow
    Write-Host "Example: Install Node.js, then run: npx http-server -p 8000" -ForegroundColor Gray
}

nPop-Location
