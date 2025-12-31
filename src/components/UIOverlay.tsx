import React, { useRef, useState, useEffect } from 'react';
import { useAudio } from '../context/AudioContext';

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
};

export const UIOverlay: React.FC = () => {
  const { play, pause, seek, isPlaying, audioController } = useAudio();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    let animationFrame: number;
    const update = () => {
      if (audioController && !isDragging) {
        const time = audioController.getCurrentTime();
        const dur = audioController.getDuration();
        setCurrentTime(time);
        setDuration(dur);
        if (dur > 0) {
          setProgress((time / dur) * 100);
        }
      }
      animationFrame = requestAnimationFrame(update);
    };
    update();
    return () => cancelAnimationFrame(animationFrame);
  }, [audioController, isDragging]);

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioController) return;
    const progressBar = e.currentTarget;
    const rect = progressBar.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    const time = (percentage / 100) * duration;

    setProgress(percentage);
    seek(time);
  };

  const handleSeekDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    handleSeek(e);
  };

  const handleSeekMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !audioController) return;
    handleSeek(e);
  };

  const handleSeekUp = () => {
    setIsDragging(false);
  };


  return (
    <div className="dark text-white font-display flex flex-col h-full grow max-w-md mx-auto w-full relative z-10 pointer-events-none">
      <header className="flex items-center justify-between p-6 pb-4 pointer-events-auto">
        <button className="flex size-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-white/80">keyboard_arrow_down</span>
        </button>
        <div className="flex flex-col items-center">
          <span className="text-xs font-medium uppercase tracking-widest text-white/50">Now Playing</span>
          <span className="text-xs font-bold text-primary">From "Hurry Up, We're Dreaming"</span>
        </div>
        <button className="flex size-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-white/80">more_vert</span>
        </button>
      </header>

      {/* Spacer to push content to bottom */}
      <div className="flex-1"></div>

      <main className="flex flex-col px-8 pb-8 mt-auto w-full pointer-events-auto">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Midnight City</h1>
            <p className="text-lg text-white/60 font-medium">M83</p>
          </div>
          <div className="flex items-center gap-4 mb-2">
            <button className="text-white/40 hover:text-primary transition-colors">
              <span className="material-symbols-outlined !text-[28px]">playlist_add</span>
            </button>
            <button className="text-primary transition-colors">
              <span className="material-symbols-outlined !text-[28px] font-variation-settings-FILL-1">favorite</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-2 mb-8 group/progress">
          <div
            className="relative h-1.5 w-full rounded-full bg-white/10 cursor-pointer overflow-hidden"
            onMouseDown={handleSeekDown}
            onMouseMove={handleSeekMove}
            onMouseUp={handleSeekUp}
            onMouseLeave={handleSeekUp}
            >
            <div className="absolute inset-0 bg-white/5"></div>
            <div
                className="absolute h-full rounded-full bg-gradient-to-r from-primary to-[#8d4db7] group-hover/progress:from-[#714dd1] group-hover/progress:to-[#4D94FF] transition-colors duration-300"
                style={{ width: `${progress}%` }}
            ></div>
            <div
                className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)] opacity-0 group-hover/progress:opacity-100 transition-opacity"
                style={{ left: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs font-medium text-white/40 font-mono tracking-wide">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-8">
          <button className="text-white/40 hover:text-white transition-colors">
            <span className="material-symbols-outlined !text-[24px]">shuffle</span>
          </button>
          <div className="flex items-center gap-6">
            <button className="text-white hover:text-primary transition-colors">
              <span className="material-symbols-outlined !text-[40px] font-variation-settings-FILL-1">skip_previous</span>
            </button>
            <button
                onClick={isPlaying ? pause : play}
                className="relative flex items-center justify-center size-20 rounded-full bg-primary hover:bg-[#6c2bf2] hover:scale-105 active:scale-95 transition-all shadow-[0_10px_30px_-5px_rgba(91,19,236,0.5)]"
            >
              <span className="material-symbols-outlined !text-[44px] text-white font-variation-settings-FILL-1">
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </button>
            <button className="text-white hover:text-primary transition-colors">
              <span className="material-symbols-outlined !text-[40px] font-variation-settings-FILL-1">skip_next</span>
            </button>
          </div>
          <button className="text-white/40 hover:text-white transition-colors">
            <span className="material-symbols-outlined !text-[24px]">repeat</span>
          </button>
        </div>

        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-white/40 text-sm">volume_mute</span>
          <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full w-[70%] bg-white/40 rounded-full"></div>
          </div>
          <span className="material-symbols-outlined text-white/40 text-sm">volume_up</span>
          <button className="ml-2 p-2 bg-white/5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition">
            <span className="material-symbols-outlined text-sm">lyrics</span>
          </button>
        </div>
      </main>
    </div>
  );
};
