/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-glitch-cyan selection:bg-glitch-magenta/50 overflow-hidden relative font-terminal">
      {/* CRT Effects */}
      <div className="crt-overlay" />
      <div className="noise" />
      <div className="scanline" />
      
      <main className="relative z-10 container mx-auto px-4 py-12 min-h-screen flex flex-col items-center justify-center gap-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-4"
        >
          <h1 
            className="text-5xl md:text-7xl font-pixel glitch-text uppercase tracking-tighter"
            data-text="SYSTEM_OVERRIDE"
          >
            SYSTEM_OVERRIDE
          </h1>
          <div className="flex items-center justify-center gap-4 text-glitch-magenta animate-pulse">
            <span className="h-px w-12 bg-glitch-magenta" />
            <p className="font-mono text-sm uppercase tracking-[0.5em]">PROTOCOL: NEON_SNAKE_V4.0</p>
            <span className="h-px w-12 bg-glitch-magenta" />
          </div>
        </motion.div>

        <div className="flex flex-col xl:flex-row items-start justify-center gap-16 w-full max-w-7xl">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: "spring" }}
            className="w-full xl:w-auto border-4 border-glitch-cyan p-2 bg-black shadow-[0_0_20px_rgba(0,255,255,0.3)]"
          >
            <div className="border-2 border-glitch-cyan/50 p-4">
              <SnakeGame />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: "spring" }}
            className="w-full xl:w-96 flex flex-col gap-8"
          >
            <div className="border-4 border-glitch-magenta p-2 bg-black shadow-[0_0_20px_rgba(255,0,255,0.3)]">
              <div className="border-2 border-glitch-magenta/50 p-4">
                <MusicPlayer />
              </div>
            </div>
            
            {/* Terminal Output Mockup */}
            <div className="p-4 bg-black border-2 border-glitch-cyan/30 font-mono text-[10px] space-y-1 h-48 overflow-hidden opacity-70">
              <p className="text-green-500">[OK] INITIALIZING_NEURAL_LINK...</p>
              <p className="text-glitch-cyan">[INFO] LOADING_DUMMY_FREQUENCIES...</p>
              <p className="text-glitch-magenta">[WARN] SIGNAL_INTERFERENCE_DETECTED</p>
              <p className="text-glitch-cyan">[INFO] SNAKE_PROCESS_ID: 0x882F</p>
              <p className="text-white/40">--------------------------------</p>
              <motion.div
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="flex gap-2"
              >
                <span className="text-glitch-cyan">{">"}</span>
                <span className="bg-glitch-cyan w-2 h-4" />
              </motion.div>
              <div className="mt-4 flex flex-wrap gap-1">
                {[...Array(40)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: Math.random() * 2, repeat: Infinity }}
                    className="w-1 h-1 bg-glitch-cyan"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <footer className="w-full max-w-7xl pt-12 border-t-2 border-glitch-cyan/20 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-pixel text-glitch-cyan/40 uppercase tracking-widest">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-glitch-magenta animate-ping" />
            <span>ENCRYPTED_CONNECTION_ESTABLISHED</span>
          </div>
          <div className="flex gap-8">
            <span>USER: {Math.random().toString(16).slice(2, 10).toUpperCase()}</span>
            <span>NODE: ASIA_SE_1</span>
          </div>
          <span className="glitch-text" data-text="NO_ESCAPE">NO_ESCAPE</span>
        </footer>
      </main>
    </div>
  );
}


