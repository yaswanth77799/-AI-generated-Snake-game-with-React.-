import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  cover: string;
  color: string;
}

const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cybernetic Echoes',
    artist: 'AI Oracle 7',
    url: 'https://cdn.pixabay.com/audio/2022/03/24/audio_33878b2779.mp3', // Synthwave track
    cover: 'https://picsum.photos/seed/cyber/400/400',
    color: 'from-cyan-500 to-blue-600'
  },
  {
    id: '2',
    title: 'Neon Drift',
    artist: 'Neural Velocity',
    url: 'https://cdn.pixabay.com/audio/2022/01/21/audio_13f32c3886.mp3', // Ambient electronic
    cover: 'https://picsum.photos/seed/neon/400/400',
    color: 'from-magenta-500 to-purple-600'
  },
  {
    id: '3',
    title: 'Void Frequency',
    artist: 'Deep Grid',
    url: 'https://cdn.pixabay.com/audio/2021/11/25/audio_91b122709e.mp3', // Dark synth
    cover: 'https://picsum.photos/seed/void/400/400',
    color: 'from-lime-500 to-emerald-600'
  }
];

export default function MusicPlayer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    skipForward();
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipForward = () => {
    setCurrentIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex items-center gap-6 mb-8">
        <motion.div
           key={currentTrack.id}
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="relative w-24 h-24 flex-shrink-0"
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${currentTrack.color} blur-xl opacity-40`} />
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            className="relative w-full h-full object-cover rounded-lg border border-white/20 shadow-lg"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="flex-1 min-w-0">
          <motion.h3 
            key={`${currentTrack.id}-title`}
            initial={{ y: 5, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-xl font-bold truncate text-white neon-glow-cyan"
          >
            {currentTrack.title}
          </motion.h3>
          <motion.p 
            key={`${currentTrack.id}-artist`}
            initial={{ y: 5, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-white/50 text-sm truncate uppercase tracking-widest font-mono"
          >
            {currentTrack.artist}
          </motion.p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-neon-cyan to-neon-magenta"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-center gap-8">
          <button 
            onClick={skipBack}
            className="text-white/60 hover:text-white transition-colors p-2"
          >
            <SkipBack size={24} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
          >
            {isPlaying ? <Pause fill="currentColor" size={24} /> : <Play fill="currentColor" className="ml-1" size={24} />}
          </button>

          <button 
            onClick={skipForward}
            className="text-white/60 hover:text-white transition-colors p-2"
          >
            <SkipForward size={24} />
          </button>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">
        <div className="flex items-center gap-2">
          <Music size={12} />
          <span>Lossless Stream</span>
        </div>
        <div className="flex items-center gap-2">
          <Volume2 size={12} />
          <span>Active</span>
        </div>
      </div>
    </div>
  );
}
