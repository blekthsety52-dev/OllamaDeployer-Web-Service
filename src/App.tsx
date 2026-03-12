/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Monitor, 
  CheckCircle2, 
  Copy, 
  ChevronRight, 
  Command,
  Server,
  Activity,
  Code2,
  Cpu,
  Layers,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type OS = 'linux' | 'macos' | 'windows';

export default function App() {
  const [activeOS, setActiveOS] = useState<OS>('linux');
  const [copied, setCopied] = useState<string | null>(null);
  const [health, setHealth] = useState<{ status: string; service: string } | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => setHealth(data))
      .catch(() => setHealth({ status: 'offline', service: 'OllamaDeployer' }));
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  const appUrl = window.location.origin;

  const deliveryCommands = {
    linux: `curl -fsSL ${appUrl}/api/install/linux | bash`,
    macos: `curl -fsSL ${appUrl}/api/install/macos | bash`,
    windows: `Invoke-WebRequest -Uri "${appUrl}/api/install/windows" -OutFile "install.ps1"; .\\install.ps1`
  };

  const osInfo = {
    linux: { name: 'Linux', icon: <Terminal className="w-5 h-5" /> },
    macos: { name: 'macOS', icon: <Command className="w-5 h-5" /> },
    windows: { name: 'Windows', icon: <Monitor className="w-5 h-5" /> }
  };

  return (
    <div className="min-h-screen bg-[#0a0502] text-[#FFFFFF] font-sans selection:bg-[#ff4e00] selection:text-[#FFFFFF] overflow-x-hidden">
      {/* Recipe 7: Atmospheric / Immersive Media Style */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#ff4e00] rounded-full blur-[120px] opacity-10 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#3a1510] rounded-full blur-[150px] opacity-20" />
      </div>

      <header className="relative h-screen flex flex-col justify-center items-center z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center px-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
            <div className={`w-1.5 h-1.5 rounded-full ${health?.status === 'ok' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-red-500'}`} />
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium opacity-70">Service: {health?.status || 'connecting'}</span>
          </div>

          <h1 className="text-6xl md:text-[120px] font-black uppercase tracking-tighter leading-[0.8] mb-6 mix-blend-difference">
            OLLAMA<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">DEPLOYER</span>
          </h1>

          <p className="max-w-xl mx-auto text-lg text-white/40 font-light tracking-wide mb-12">
            A comprehensive web service for dynamic, idempotent orchestration of <span className="text-white">Gemini-3-Pro-Preview</span> on edge infrastructure.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {(['linux', 'macos', 'windows'] as OS[]).map((os) => (
              <button
                key={os}
                onClick={() => setActiveOS(os)}
                className={`px-8 py-4 rounded-full border transition-all duration-500 flex items-center gap-3 backdrop-blur-xl ${
                  activeOS === os 
                    ? 'bg-white text-black border-white shadow-[0_0_40px_rgba(255,255,255,0.2)]' 
                    : 'bg-white/5 text-white border-white/10 hover:border-white/30'
                }`}
              >
                {osInfo[os].icon}
                <span className="text-xs font-bold uppercase tracking-widest">{osInfo[os].name}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
          <ChevronRight className="w-6 h-6 rotate-90" />
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Architecture & Features */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl">
              <Layers className="w-6 h-6 text-[#ff4e00] mb-6" />
              <h3 className="text-xl font-bold mb-4">Architecture Overview</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                A lightweight Polyglot Web Service serving strictly vetted, idempotent scripts. The client executes locally, triggering sequential OS checks, binary acquisition, and model bootstrapping.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl">
                <Zap className="w-5 h-5 text-[#ff4e00] mb-4" />
                <div className="text-2xl font-mono mb-1">{"<"}50ms</div>
                <div className="text-[10px] uppercase tracking-widest opacity-40">Delivery</div>
              </div>
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl">
                <ShieldCheck className="w-5 h-5 text-[#ff4e00] mb-4" />
                <div className="text-2xl font-mono mb-1">{"<"}2s</div>
                <div className="text-[10px] uppercase tracking-widest opacity-40">Pre-flight</div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl">
              <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-6 opacity-40">Key Capabilities</h4>
              <ul className="space-y-6">
                {[
                  { id: '01', text: "OS-aware pre-installation checks" },
                  { id: '02', text: "Idempotent zero-prompt installers" },
                  { id: '03', text: "Automated post-install validation" },
                  { id: '04', text: "Model manifest verification" },
                  { id: '05', text: "Built-in troubleshooting diagnostics" }
                ].map((item) => (
                  <li key={item.id} className="flex gap-4">
                    <span className="text-[10px] font-mono text-[#ff4e00]">{item.id}</span>
                    <span className="text-xs text-white/70 leading-tight">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Delivery Endpoint */}
          <div className="lg:col-span-8">
            <div className="sticky top-12 p-1 rounded-[40px] bg-gradient-to-br from-white/20 to-transparent">
              <div className="p-12 rounded-[38px] bg-[#0a0502] backdrop-blur-3xl">
                <div className="flex justify-between items-center mb-12">
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-[#ff4e00] mb-2">Delivery Endpoint</h3>
                    <p className="text-3xl font-bold">{osInfo[activeOS].name} Bootstrap</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <Code2 className="w-6 h-6" />
                  </div>
                </div>

                <div className="relative group mb-12">
                  <div className="absolute -inset-1 bg-[#ff4e00] opacity-10 blur-2xl group-hover:opacity-20 transition duration-1000" />
                  <div className="relative p-8 rounded-2xl bg-black/40 border border-white/10 font-mono">
                    <div className="flex items-center gap-2 mb-6 opacity-30">
                      <Terminal className="w-4 h-4" />
                      <span className="text-[10px] uppercase tracking-widest">One-Line Execution</span>
                    </div>
                    <code className="block text-lg md:text-xl leading-relaxed text-white break-all">
                      {deliveryCommands[activeOS]}
                    </code>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => copyToClipboard(deliveryCommands[activeOS])}
                    className="flex-1 px-8 py-5 rounded-2xl bg-[#ff4e00] text-white font-bold uppercase tracking-widest text-xs hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_20px_40px_rgba(255,78,0,0.2)]"
                  >
                    {copied === deliveryCommands[activeOS] ? 'Command Copied' : 'Copy Bootstrap Command'}
                  </button>
                  <a 
                    href="/docs/troubleshooting.md"
                    target="_blank"
                    className="px-8 py-5 rounded-2xl bg-white/5 border border-white/10 text-white/70 font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
                  >
                    Troubleshooting
                  </a>
                </div>

                <div className="mt-12 pt-12 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                      <Server className="w-4 h-4 opacity-40" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest opacity-30 mb-1">Infrastructure</div>
                      <div className="text-xs font-mono">Edge Node: {health?.service || 'OllamaDeployer'}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-widest opacity-30 mb-1">Version</div>
                    <div className="text-xs font-mono">v1.0.0-stable</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 px-6 bg-black/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff4e00] to-[#3a1510] flex items-center justify-center text-white font-black text-sm shadow-lg">OD</div>
            <span className="text-[10px] uppercase tracking-[0.5em] opacity-30">OllamaDeployer Web Service</span>
          </div>
          <div className="flex gap-12 text-[10px] uppercase tracking-[0.2em] font-bold opacity-30">
            <a href="#" className="hover:text-[#ff4e00] transition-colors">Documentation</a>
            <a href="#" className="hover:text-[#ff4e00] transition-colors">Security</a>
            <a href="#" className="hover:text-[#ff4e00] transition-colors">GitHub</a>
          </div>
        </div>
      </footer>

      {/* Toast */}
      <AnimatePresence>
        {copied && (
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="fixed bottom-12 right-12 bg-white text-black px-8 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] z-50 shadow-2xl backdrop-blur-xl"
          >
            Command Copied
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
