#!/bin/bash
# Linux Idempotent Installer & Runner
# Validates constraints, installs Ollama if missing, pulls gemini model, and enters REPL.

set -e

echo ">>> [01/05] Pre-installation Checklist"
echo "--- Checking Architecture..."
ARCH=$(uname -m)
echo "Found: $ARCH (Expected: x86_64)"
[ "$ARCH" != 'x86_64' ] && echo 'Error: Requires 64-bit OS' && exit 1

echo "--- Checking RAM..."
RAM_MB=$(free -m | awk '/^Mem:/{print $2}')
echo "Found: ${RAM_MB}MB (Expected: >= 8192MB)"
[ "$RAM_MB" -lt 8192 ] && echo 'Error: Requires >= 8GB RAM' && exit 1

echo "--- Checking Disk Space..."
DISK_MB=$(df -m . | awk 'NR==2{print $4}')
echo "Found: ${DISK_MB}MB (Expected: >= 10240MB)"
[ "$DISK_MB" -lt 10240 ] && echo 'Error: Requires >= 10GB Disk' && exit 1

echo "--- Checking Port 11434..."
if ss -tuln | grep -q ':11434 '; then 
    echo 'Error: Port 11434 in use'
    exit 1
fi
echo "Port 11434 is available."

echo ">>> [02/05] Installation"
if ! command -v ollama &> /dev/null; then 
    echo "Ollama not found. Installing..."
    curl -fsSL https://ollama.com/install.sh | sh
else
    echo "Ollama already installed."
fi

echo ">>> [03/05] Post-install Validation"
OLLAMA_VERSION=$(ollama --version | awk '{print $NF}')
echo "Ollama Version: $OLLAMA_VERSION"
# Simple semantic version check (>= 0.6)
MAJOR=$(echo $OLLAMA_VERSION | cut -d. -f1)
MINOR=$(echo $OLLAMA_VERSION | cut -d. -f2)
if [ "$MAJOR" -eq 0 ] && [ "$MINOR" -lt 6 ]; then
    echo "Error: Ollama version >= 0.6 required. Found $OLLAMA_VERSION"
    exit 1
fi

echo "--- Ensuring Service is Running..."
if command -v systemctl &> /dev/null; then
    systemctl is-active --quiet ollama || sudo systemctl start ollama
fi

echo ">>> [04/05] Model Pulling & Verification"
echo "Pulling gemini-3-pro-preview..."
ollama pull gemini-3-pro-preview

echo "Verifying Manifest..."
if ollama list | grep -q "gemini-3-pro-preview"; then
    echo "Manifest verified: gemini-3-pro-preview is ready."
else
    echo "Error: Model pull failed or manifest missing."
    exit 1
fi

echo ">>> [05/05] Interactive Session"
echo "Bootstrapping interactive session..."
echo '>>> Send a message (/? for help)'
ollama run gemini-3-pro-preview
