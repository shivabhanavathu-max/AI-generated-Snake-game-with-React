import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Gamepad2, Music, Zap, Info } from 'lucide-react';

export default function App() {
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = (score: number) => {
    if (score > highScore) {
      setHighScore(score);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500 selection:text-black overflow-x-hidden">
      {/* Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-magenta-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Navigation / Header */}
      <header className="relative z-10 border-b border-white/5 backdrop-blur-md bg-black/20">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-magenta-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)]">
              <Zap className="text-black fill-black" size={20} />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter uppercase italic leading-none">Neon Rhythm</h1>
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-[0.3em]">Vaporwave Edition</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-cyan-400 border-b-2 border-cyan-400 pb-1">Arcade</a>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Playlist</a>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Leaderboard</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[9px] uppercase tracking-widest text-gray-500 font-bold">Global High Score</span>
              <span className="text-lg font-black font-mono text-magenta-500 leading-none">{highScore}</span>
            </div>
            <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
              <Info size={18} />
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Game Info & Stats */}
          <div className="lg:col-span-3 space-y-8 order-2 lg:order-1">
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-cyan-400">
                <Gamepad2 size={18} />
                <h2 className="text-xs font-black uppercase tracking-[0.2em]">Game Manual</h2>
              </div>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400 uppercase font-bold">Movement</span>
                  <div className="flex gap-1">
                    <kbd className="px-2 py-1 rounded bg-white/10 text-[10px] font-mono border border-white/10">↑</kbd>
                    <kbd className="px-2 py-1 rounded bg-white/10 text-[10px] font-mono border border-white/10">↓</kbd>
                    <kbd className="px-2 py-1 rounded bg-white/10 text-[10px] font-mono border border-white/10">←</kbd>
                    <kbd className="px-2 py-1 rounded bg-white/10 text-[10px] font-mono border border-white/10">→</kbd>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-400 uppercase font-bold">Pause</span>
                  <kbd className="px-3 py-1 rounded bg-white/10 text-[10px] font-mono border border-white/10">SPACE</kbd>
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                  Navigate the neon snake to consume the magenta energy orbs. Each orb increases your speed and rhythm. Don't hit the walls or yourself.
                </p>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-2 text-magenta-500">
                <Zap size={18} />
                <h2 className="text-xs font-black uppercase tracking-[0.2em]">Live Stats</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[9px] uppercase tracking-widest text-gray-500 block mb-1">Multiplier</span>
                  <span className="text-xl font-black font-mono">x1.5</span>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[9px] uppercase tracking-widest text-gray-500 block mb-1">Energy</span>
                  <div className="w-full h-1.5 bg-white/10 rounded-full mt-2 overflow-hidden">
                    <div className="w-3/4 h-full bg-magenta-500"></div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Center Column: The Game */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <SnakeGame onScoreChange={handleScoreChange} />
            </motion.div>
          </div>

          {/* Right Column: Music Player */}
          <div className="lg:col-span-3 space-y-8 order-3">
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-cyan-400">
                <Music size={18} />
                <h2 className="text-xs font-black uppercase tracking-[0.2em]">Audio Core</h2>
              </div>
              <MusicPlayer />
            </section>
            
            <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-magenta-500/10 border border-white/5">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">System Status</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs font-mono text-green-500 uppercase">All Systems Nominal</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 opacity-50 grayscale hover:grayscale-0 transition-all cursor-default">
            <Zap size={16} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Built for Neon Nights</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Support</a>
          </div>
          <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">
            © 2026 NEON RHYTHM ARCADE
          </div>
        </div>
      </footer>
    </div>
  );
}
