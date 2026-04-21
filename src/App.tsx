import React, { useState } from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Activity, Trophy, Zap } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white font-sans selection:bg-neon-cyan selection:text-black overflow-hidden flex flex-col items-center justify-center p-4 md:p-8">
      {/* Background Neon Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-cyan/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-magenta/10 blur-[120px] rounded-full animate-pulse [animation-delay:1s]" />
        
        {/* Grid Background Effect */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }} 
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-center">
        
        {/* Left Section: Stats & Title */}
        <div className="flex flex-col gap-8 order-2 lg:order-1">
          <div className="space-y-2">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan text-[10px] uppercase font-mono tracking-[0.2em]"
            >
              <Zap size={12} className="fill-current" />
              <span>Real-time Sync Active</span>
            </motion.div>
            <motion.h1 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl font-black italic tracking-tighter leading-tight"
            >
              NEON<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-magenta">PULSE</span>
            </motion.h1>
          </div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-white/40 text-[10px] uppercase tracking-widest font-mono mb-1">
                <Trophy size={14} />
                High Score
              </div>
              <div className="text-3xl font-mono font-bold text-neon-cyan">{highScore}</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-white/40 text-[10px] uppercase tracking-widest font-mono mb-1">
                <Activity size={14} />
                Current
              </div>
              <div className="text-3xl font-mono font-bold text-neon-magenta">{score}</div>
            </div>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/40 text-sm max-w-xs leading-relaxed"
          >
            Navigate the grid, consume the data nodes, and maintain the frequency. 
            The snake grows as the synth evolves.
          </motion.p>
        </div>

        {/* Center Section: Game */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="order-1 lg:order-2"
        >
          <SnakeGame onScoreChange={handleScoreChange} />
        </motion.div>

        {/* Right Section: Player */}
        <div className="flex flex-col items-center lg:items-end gap-8 order-3">
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <MusicPlayer />
          </motion.div>

          {/* Social / Info labels */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="hidden lg:flex flex-col items-end gap-2 text-[10px] font-mono text-white/20 uppercase tracking-[0.3em] [writing-mode:vertical-rl]"
          >
            <span>Audio Visualizer v1.0.4</span>
            <div className="h-12 w-[1px] bg-white/10 my-2" />
            <span>AI Studio Gen / Build</span>
          </motion.div>
        </div>
      </div>

      {/* Footer / Mobile Nav */}
      <footer className="mt-12 text-[10px] font-mono text-white/20 uppercase tracking-[0.4em] text-center">
        &copy; 2026 SYNTH-WAVE ENTERTAINMENT • ALL RIGHTS RESERVED
      </footer>
    </div>
  );
}

