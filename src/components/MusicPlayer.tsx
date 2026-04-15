import React, { useState, useRef, useEffect } from 'react';
import { TRACKS } from '../constants';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2 } from 'lucide-react';
import { motion } from 'motion/react';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Audio play blocked:', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-6">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="flex items-center gap-6">
        <motion.div 
          key={currentTrack.id}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-24 h-24 flex-shrink-0"
        >
          <div className="absolute -inset-2 bg-cyan-500/20 blur-xl rounded-full animate-pulse"></div>
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title}
            className="w-full h-full object-cover rounded-xl border border-white/20 relative z-10"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-black text-white truncate tracking-tight uppercase italic">{currentTrack.title}</h3>
          <p className="text-cyan-400 font-mono text-xs uppercase tracking-widest">{currentTrack.artist}</p>
          <div className="flex items-center gap-2 mt-2">
            <div className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-bold text-cyan-500 uppercase tracking-tighter">
              AI Generated
            </div>
            <div className="px-2 py-0.5 rounded bg-magenta-500/10 border border-magenta-500/20 text-[10px] font-bold text-magenta-500 uppercase tracking-tighter">
              44.1kHz
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-magenta-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-mono text-gray-500 uppercase tracking-widest">
          <span>{Math.floor((audioRef.current?.currentTime || 0) / 60)}:{(Math.floor((audioRef.current?.currentTime || 0) % 60)).toString().padStart(2, '0')}</span>
          <span>{Math.floor(currentTrack.duration / 60)}:{Math.floor(currentTrack.duration % 60).toString().padStart(2, '0')}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={handlePrev} className="text-gray-400 hover:text-white transition-colors">
            <SkipBack size={24} />
          </button>
          <button 
            onClick={togglePlay}
            className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:bg-cyan-400 transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
          </button>
          <button onClick={handleNext} className="text-gray-400 hover:text-white transition-colors">
            <SkipForward size={24} />
          </button>
        </div>
        
        <div className="flex items-center gap-3 text-gray-500">
          <Volume2 size={18} />
          <div className="w-20 h-1 bg-white/10 rounded-full">
            <div className="w-2/3 h-full bg-white/40 rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="mt-2 pt-4 border-t border-white/5">
        <div className="flex items-center gap-2 text-gray-500 mb-3">
          <Music2 size={14} />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Up Next</span>
        </div>
        <div className="space-y-2">
          {TRACKS.map((track, idx) => (
            <button 
              key={track.id}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
              className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${idx === currentTrackIndex ? 'bg-white/10 text-cyan-400' : 'hover:bg-white/5 text-gray-400'}`}
            >
              <img src={track.cover} className="w-8 h-8 rounded object-cover" referrerPolicy="no-referrer" />
              <div className="flex-1 text-left">
                <div className="text-[11px] font-bold truncate uppercase tracking-tight">{track.title}</div>
                <div className="text-[9px] font-mono opacity-50 uppercase">{track.artist}</div>
              </div>
              {idx === currentTrackIndex && (
                <div className="flex gap-0.5">
                  {[1, 2, 3].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ height: isPlaying ? [4, 12, 4] : 4 }}
                      transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                      className="w-0.5 bg-cyan-400 rounded-full"
                    />
                  ))}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
