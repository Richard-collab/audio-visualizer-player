import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AudioController, type AudioState } from '../audio/AudioController';

interface AudioContextType extends AudioState {
  loadFile: (file: File) => Promise<void>;
  play: () => void;
  pause: () => void;
  seek: (time: number) => void;
  audioController: AudioController | null;
}

const AudioContext = createContext<AudioContextType | null>(null);

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) throw new Error("useAudio must be used within AudioProvider");
  return context;
};

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const controllerRef = useRef<AudioController | null>(null);
  const [state, setState] = useState<AudioState>({
    buffer: null,
    bpm: null,
    colorTheme: null,
    analyser: null,
    context: null,
    source: null,
    isPlaying: false,
    startTime: 0,
    pausedAt: 0,
  });

  useEffect(() => {
    controllerRef.current = new AudioController((newState) => {
      setState(prev => ({ ...prev, ...newState }));
    });

    // Clean up
    return () => {
        controllerRef.current?.stop();
    };
  }, []);

  const loadFile = async (file: File) => {
    await controllerRef.current?.loadFile(file);
  };

  const play = () => {
    controllerRef.current?.resumeContext();
    controllerRef.current?.play();
  };

  const pause = () => controllerRef.current?.pause();

  const seek = (time: number) => controllerRef.current?.seek(time);

  return (
    <AudioContext.Provider value={{ ...state, loadFile, play, pause, seek, audioController: controllerRef.current }}>
      {children}
    </AudioContext.Provider>
  );
};
