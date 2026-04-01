/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Activity, Radio } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-glitch-bg text-cyan selection:bg-magenta selection:text-black font-pixel relative overflow-hidden p-4 md:p-8">
      
      {/* Header - Glitchy & Brutalist */}
      <header className="relative z-10 mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b-4 border-cyan pb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-magenta flex items-center justify-center brutal-border">
            <Terminal className="text-black" size={32} />
          </div>
          <div>
            <h1 className="text-3xl md:text-5xl font-black glitch uppercase tracking-tighter" data-text="VOID_RUNNER">
              VOID_RUNNER
            </h1>
            <p className="text-xs font-mono text-magenta uppercase mt-1">PROTOCOL_v0.99 // STATUS: UNSTABLE</p>
          </div>
        </div>

        <nav className="flex gap-4 md:gap-8 text-[10px] md:text-xs uppercase tracking-widest">
          <span className="hover:bg-cyan hover:text-black p-1 cursor-pointer transition-all">DATA_LOGS</span>
          <span className="hover:bg-magenta hover:text-black p-1 cursor-pointer transition-all">SYS_CONFIG</span>
          <span className="hover:bg-yellow hover:text-black p-1 cursor-pointer transition-all">NULL_PTR</span>
        </nav>
      </header>

      <main className="relative z-10 container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left - System Stats (Cryptic) */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3 space-y-8"
        >
          <div className="p-6 brutal-border bg-black/60">
            <div className="flex items-center gap-2 mb-6 text-magenta">
              <Activity size={20} />
              <h2 className="text-xs uppercase">BIO_METRICS</h2>
            </div>
            <div className="space-y-6 font-mono text-sm">
              <div className="flex justify-between border-b border-cyan/20 pb-2">
                <span className="text-cyan/50">MAX_SCORE</span>
                <span className="text-yellow">0x0992</span>
              </div>
              <div className="flex justify-between border-b border-cyan/20 pb-2">
                <span className="text-cyan/50">ITERATIONS</span>
                <span className="text-yellow">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cyan/50">THREAT_LVL</span>
                <span className="text-magenta">CRITICAL</span>
              </div>
            </div>
          </div>

          <div className="p-6 brutal-border bg-magenta/10">
            <div className="flex items-center gap-2 mb-4 text-yellow">
              <Radio size={20} />
              <h2 className="text-xs uppercase">SIGNAL_INTEL</h2>
            </div>
            <p className="text-[10px] font-mono text-cyan/70 leading-relaxed uppercase">
              "THE_GRID_IS_COLLAPSING. CONSUME_DATA_PACKETS. AVOID_SELF_INTERSECTION. THE_MUSIC_IS_THE_ONLY_TRUTH."
            </p>
          </div>
        </motion.div>

        {/* Center - Snake Game (The Core) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-6 flex justify-center"
        >
          <SnakeGame />
        </motion.div>

        {/* Right - Music Player (The Signal) */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 flex flex-col gap-8"
        >
          <MusicPlayer />
          
          <div className="p-4 brutal-border bg-cyan/5 text-[9px] font-mono text-cyan/60 uppercase">
            <div className="flex justify-between mb-2">
              <span>BUFFER_STATUS</span>
              <span>99%</span>
            </div>
            <div className="w-full h-2 bg-black border border-cyan/30">
              <motion.div 
                className="h-full bg-magenta"
                animate={{ width: ['20%', '80%', '40%', '95%'] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <div className="mt-2 text-[8px] text-magenta/50">
              ERR_CONNECTION_REFUSED // RETRYING...
            </div>
          </div>
        </motion.div>

      </main>

      {/* Footer - Glitchy Bar */}
      <footer className="fixed bottom-0 left-0 w-full h-8 bg-black border-t-4 border-cyan flex items-center px-4 justify-between text-[8px] font-mono text-cyan/40">
        <span>© 2026 VOID_CORP // ALL_RIGHTS_RESERVED</span>
        <span className="animate-pulse">CONNECTION_STABLE_01010101</span>
      </footer>
    </div>
  );
}
