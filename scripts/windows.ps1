# Windows Idempotent Installer & Runner
# Validates constraints, installs Ollama, pulls gemini model, and enters REPL.
$ErrorActionPreference = 'Stop'

Write-Host ">>> [01/05] Pre-installation Checklist"
Write-Host "--- Checking Architecture..."
$arch = $env:PROCESSOR_ARCHITECTURE
Write-Host "Found: $arch (Expected: AMD64)"
if ($arch -ne 'AMD64') { Write-Error 'Error: Requires 64-bit OS'; exit 1 }

Write-Host "--- Checking RAM..."
$ram = [math]::Round((Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory / 1GB)
Write-Host "Found: ${ram}GB (Expected: >= 8GB)"
if ($ram -lt 8) { Write-Error 'Error: Requires >= 8GB RAM'; exit 1 }

Write-Host "--- Checking Disk Space..."
$disk = [math]::Round((Get-Volume -DriveLetter C).SizeRemaining / 1GB)
Write-Host "Found: ${disk}GB (Expected: >= 10GB)"
if ($disk -lt 10) { Write-Error 'Error: Requires >= 10GB Disk'; exit 1 }

Write-Host "--- Checking Port 11434..."
if (Get-NetTCPConnection -LocalPort 11434 -ErrorAction SilentlyContinue) { 
    Write-Error 'Error: Port 11434 in use'
    exit 1 
}
Write-Host "Port 11434 is available."

Write-Host ">>> [02/05] Installation"
if (!(Get-Command ollama -ErrorAction SilentlyContinue)) {
  Write-Host "Ollama not found. Downloading Installer..."
  Invoke-WebRequest -Uri 'https://ollama.com/download/OllamaSetup.exe' -OutFile 'OllamaSetup.exe'
  Write-Host "Running Silent Install..."
  Start-Process -FilePath 'OllamaSetup.exe' -ArgumentList '/S' -Wait -NoNewWindow
  Write-Host "Installation complete."
} else {
  Write-Host "Ollama already installed."
}

Write-Host ">>> [03/05] Post-install Validation"
$version = (ollama --version).Split(' ')[-1]
Write-Host "Ollama Version: $version"

Write-Host ">>> [04/05] Model Pulling & Verification"
Write-Host "Pulling gemini-3-pro-preview..."
ollama pull gemini-3-pro-preview

Write-Host "Verifying Manifest..."
$list = ollama list
if ($list -like "*gemini-3-pro-preview*") {
    Write-Host "Manifest verified: gemini-3-pro-preview is ready."
} else {
    Write-Error "Error: Model pull failed or manifest missing."
    exit 1
}

Write-Host ">>> [05/05] Interactive Session"
Write-Host "Bootstrapping interactive session..."
Write-Host '>>> Send a message (/? for help)'
ollama run gemini-3-pro-preview
