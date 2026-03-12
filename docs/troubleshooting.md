# Troubleshooting & Diagnostics

Comprehensive guide for resolving common issues during the deployment of Ollama and Gemini-3-Pro-Preview.

## 1. Pre-installation Failures

### Architecture Mismatch
- **Issue**: Script fails with "Requires 64-bit OS".
- **Fix**: Ollama requires a 64-bit architecture (x86_64 or arm64). Ensure your OS is not 32-bit.

### Insufficient Resources
- **Issue**: Script fails with "Requires >= 8GB RAM" or "Requires >= 10GB Disk".
- **Fix**: Free up disk space or increase system memory. If running in a VM, adjust the allocated resources.

## 2. Port Binding Issues (11434)

### Port Already in Use
- **Issue**: Port 11434 is occupied by another process.
- **Diagnostics**:
  - **Linux**: `sudo ss -tulpn | grep 11434`
  - **macOS**: `sudo lsof -i :11434`
  - **Windows**: `Get-NetTCPConnection -LocalPort 11434`
- **Fix**: Stop the conflicting service or kill the process:
  - **Linux/macOS**: `kill -9 <PID>`
  - **Windows**: `Stop-Process -Id <PID>`

## 3. Installation & Service Issues

### Permission Denied (Linux)
- **Issue**: Cannot communicate with the Ollama daemon.
- **Fix**: Add your user to the `ollama` group:
  ```bash
  sudo usermod -aG ollama $USER
  newgrp ollama
  ```

### Service Not Starting
- **Linux**: `sudo systemctl restart ollama`
- **macOS**: `ollama serve &`
- **Windows**: Restart the Ollama application from the System Tray.

## 4. Network & Model Pulling

### SSL/Certificate Errors
- **Issue**: `curl` or `ollama pull` fails with SSL errors.
- **Fix**: Update your CA certificates:
  - **Ubuntu/Debian**: `sudo apt-get install --reinstall ca-certificates`
  - **macOS**: `brew install openssl`

### Proxy Configuration
- **Issue**: Pulling models fails in a corporate environment.
- **Fix**: Export proxy variables before running the script:
  ```bash
  export http_proxy=http://your-proxy:8080
  export https_proxy=http://your-proxy:8080
  ```

## 5. Model Verification

### Manifest Missing
- **Issue**: `ollama run` fails with "model not found".
- **Fix**: Manually pull the model and check the list:
  ```bash
  ollama pull gemini-3-pro-preview
  ollama list
  ```

## 6. System Health Check

Run these commands to verify the overall state:
- **Check Version**: `ollama --version`
- **Check Running Models**: `ollama ps`
- **Check Logs (Linux)**: `journalctl -u ollama`
