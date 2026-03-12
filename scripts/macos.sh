#!/bin/bash
# macOS Homebrew Installer Fallback
# Validates constraints, installs Ollama, pulls gemini model, and enters REPL.

set -e

echo ">>> [01/05] Pre-installation Checklist"
echo "--- Checking Architecture..."
ARCH=$(uname -m)
echo "Found: $ARCH (Expected: arm64 or x86_64)"
# macOS is generally 64-bit on all modern versions

echo "--- Checking RAM..."
RAM_GB=$(sysctl hw.memsize | awk '{print $2/1024/1024/1024}')
echo "Found: ${RAM_GB}GB (Expected: >= 8GB)"
if (( $(echo "$RAM_GB < 8" | bc -l) )); then
    echo "Error: Requires >= 8GB RAM"
    exit 1
fi

echo "--- Checking Disk Space..."
DISK_GB=$(df -g . | awk 'NR==2{print $4}')
echo "Found: ${DISK_GB}GB (Expected: >= 10GB)"
if [ "$DISK_GB" -lt 10 ]; then
    echo "Error: Requires >= 10GB Disk"
    exit 1
fi

echo "--- Checking Port 11434..."
if lsof -Pi :11434 -sTCP:LISTEN -t >/dev/null ; then
    echo "Error: Port 11434 in use"
    exit 1
fi
echo "Port 11434 is available."

echo ">>> [02/05] Installation"
if ! command -v ollama &> /dev/null; then
  if ! command -v brew &> /dev/null; then
    echo 'Homebrew not found, using curl fallback...'
    curl -L https://ollama.com/download/mac -o Ollama-darwin.zip
    unzip -o Ollama-darwin.zip -d /Applications
    echo ">>> Please launch Ollama from Applications and then return to this terminal."
    echo ">>> Press Enter once Ollama is running..."
    read
  else
    echo ">>> Installing via Homebrew..."
    brew install ollama
  fi
else
  echo "Ollama already installed."
fi

echo ">>> [03/05] Post-install Validation"
# Start ollama in background if not running
if ! pgrep -x "ollama" > /dev/null; then
    echo "Starting Ollama service..."
    ollama serve > /dev/null 2>&1 &
    sleep 5
fi

OLLAMA_VERSION=$(ollama --version | awk '{print $NF}')
echo "Ollama Version: $OLLAMA_VERSION"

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
ollama run gemini-3-pro-preview
