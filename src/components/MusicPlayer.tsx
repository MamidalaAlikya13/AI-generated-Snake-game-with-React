import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Radio } from 'lucide-react';
import { Track } from '../types';
import { motion } from 'motion/react';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'VOID_NOISE_01',
    artist: 'NULL_ENTITY',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/glitch1/300/300'
  },
  {
    id: '2',
    title: 'STATIC_FLOW',
    artist: 'GHOST_IN_SHELL',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/glitch2/300/300'
  },
  {
    id: '3',
    title: 'RECURSION_ERR',
    artist: 'BINARY_GOD',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/glitch3/300/300'
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = DUMMY_TRACKS[currentIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Playback failed", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-full max-w-md bg-black/80 brutal-border p-6 flex flex-col gap-6">
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
      
      <div className="flex flex-col gap-4">
        <div className="relative w-full aspect-square brutal-border overflow-hidden">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover grayscale contrast-150"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 bg-magenta/20 flex items-center justify-center mix-blend-overlay">
              <div className="w-full h-full animate-pulse bg-cyan/10" />
            </div>
          )}
          <div className="absolute top-2 left-2 bg-black px-2 py-1 text-[8px] text-cyan border border-cyan">
            SIGNAL_LOCKED
          </div>
        </div>

        <div className="space-y-1">
          <h3 className="text-sm font-black text-cyan glitch truncate uppercase" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="text-magenta text-[10px] font-mono uppercase tracking-tighter">
            {currentTrack.artist}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-4 w-full bg-black border-2 border-cyan relative overflow-hidden">
          <motion.div 
            className="h-full bg-magenta"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-[8px] text-cyan mix-blend-difference font-mono">
            {Math.floor(progress)}%_SYNCED
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={prevTrack} className="text-cyan hover:text-magenta transition-colors">
          <SkipBack size={24} />
        </button>
        
        <button 
          onClick={togglePlay}
          className="brutal-btn w-16 h-16 flex items-center justify-center"
        >
          {isPlaying ? <Pause fill="black" size={32} /> : <Play fill="black" size={32} />}
        </button>

        <button onClick={nextTrack} className="text-cyan hover:text-magenta transition-colors">
          <SkipForward size={24} />
        </button>
      </div>

      <div className="flex items-center gap-2 text-magenta/40 text-[8px] font-mono justify-center uppercase">
        <Radio size={12} />
        <span>BROADCASTING_FROM_THE_VOID</span>
      </div>
    </div>
  );
};
