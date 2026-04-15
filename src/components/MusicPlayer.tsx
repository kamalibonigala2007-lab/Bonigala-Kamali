/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { DUMMY_TRACKS, Track } from '../types';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Music,
  Disc
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleSkipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handleSkipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setProgress(value[0]);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-md p-4 bg-black font-terminal">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleSkipForward}
      />

      <div className="flex flex-col gap-8">
        {/* Track Info */}
        <div className="flex flex-col items-center text-center gap-4">
          <div className="relative">
            <motion.div
              animate={{ 
                rotate: isPlaying ? 360 : 0,
                scale: isPlaying ? [1, 1.05, 1] : 1
              }}
              transition={{ 
                rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                scale: { duration: 0.2, repeat: Infinity }
              }}
              className="relative w-32 h-32 border-4 border-glitch-magenta shadow-[0_0_15px_rgba(255,0,255,0.4)]"
            >
              <img 
                src={currentTrack.cover} 
                alt={currentTrack.title}
                className="w-full h-full object-cover grayscale contrast-125"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-glitch-magenta/20 mix-blend-overlay" />
            </motion.div>
          </div>

          <div className="space-y-1">
            <h3 className="text-xl font-pixel text-glitch-magenta glitch-text uppercase" data-text={currentTrack.title}>{currentTrack.title}</h3>
            <p className="text-glitch-cyan text-xs font-pixel opacity-70">SOURCE: {currentTrack.artist}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-3">
          <Slider
            value={[progress]}
            max={duration}
            step={0.1}
            onValueChange={handleSeek}
            className="cursor-crosshair"
          />
          <div className="flex justify-between text-[10px] font-pixel text-glitch-magenta/60 uppercase tracking-widest">
            <span>T_CURR: {formatTime(progress)}</span>
            <span>T_TOTAL: {formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-center gap-6">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleSkipBack}
              className="text-white hover:text-glitch-magenta hover:bg-glitch-magenta/10 rounded-none border-2 border-transparent hover:border-glitch-magenta"
            >
              <SkipBack className="w-6 h-6 fill-current" />
            </Button>
            
            <Button
              size="icon"
              onClick={togglePlay}
              className="w-16 h-16 rounded-none bg-glitch-magenta hover:bg-white text-black shadow-[0_0_20px_rgba(255,0,255,0.5)] transition-all"
            >
              {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={handleSkipForward}
              className="text-white hover:text-glitch-magenta hover:bg-glitch-magenta/10 rounded-none border-2 border-transparent hover:border-glitch-magenta"
            >
              <SkipForward className="w-6 h-6 fill-current" />
            </Button>
          </div>

          <div className="flex items-center gap-4 px-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMuted(!isMuted)}
              className="text-glitch-magenta/60 hover:text-glitch-magenta"
            >
              {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </Button>
            <Slider
              value={[isMuted ? 0 : volume]}
              max={1}
              step={0.01}
              onValueChange={(v) => {
                setVolume(v[0]);
                setIsMuted(false);
              }}
              className="flex-1"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
