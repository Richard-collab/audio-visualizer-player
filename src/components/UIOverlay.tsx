import React, { useRef } from 'react';
import { useAudio } from '../context/AudioContext';

export const UIOverlay: React.FC = () => {
  const {
    loadFile,
    play,
    pause,
    seek,
    isPlaying,
    buffer,
    bpm,
    colorTheme,
    audioController
  } = useAudio();

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Local state for progress bar to update smoothly
  const [progress, setProgress] = React.useState(0);
  const [isDragging, setIsDragging] = React.useState(false);

  React.useEffect(() => {
    let animationFrame: number;

    const update = () => {
      if (audioController && !isDragging) {
        const currentTime = audioController.getCurrentTime();
        const duration = audioController.getDuration();
        if (duration > 0) {
            setProgress((currentTime / duration) * 100);
        }
      }
      animationFrame = requestAnimationFrame(update);
    };

    update();
    return () => cancelAnimationFrame(animationFrame);
  }, [audioController, isDragging]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await loadFile(e.target.files[0]);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setProgress(val);
    if (audioController) {
        const time = (val / 100) * audioController.getDuration();
        seek(time);
    }
  };

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      padding: '20px',
      color: 'white',
      pointerEvents: 'none', // Let clicks pass through to canvas where empty
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      zIndex: 10
    }}>
      {/* Header / Info */}
      <div style={{ pointerEvents: 'auto', background: 'rgba(0,0,0,0.5)', padding: '15px', borderRadius: '8px', maxWidth: '400px' }}>
        <h1 style={{ margin: '0 0 10px 0', fontSize: '1.2rem' }}>Audio Visualizer</h1>

        <input
            type="file"
            accept="audio/*"
            onChange={handleFileChange}
            ref={fileInputRef}
            style={{ marginBottom: '10px', display: 'block' }}
        />

        {buffer && (
            <div style={{ fontSize: '0.9rem', marginBottom: '10px' }}>
                <div>Status: {isPlaying ? 'Playing' : 'Paused'}</div>
                <div>Detected BPM: {bpm ? Math.round(bpm) : 'Analyzing...'}</div>
                <div>Theme: {colorTheme ? colorTheme.toUpperCase() : '...'}</div>
            </div>
        )}

        {buffer && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={isPlaying ? pause : play} style={{ padding: '8px 16px', cursor: 'pointer' }}>
                    {isPlaying ? 'Pause' : 'Play'}
                </button>

                <input
                    type="range"
                    min="0"
                    max="100"
                    step="0.1"
                    value={progress}
                    onChange={handleSeek}
                    onMouseDown={() => setIsDragging(true)}
                    onMouseUp={() => setIsDragging(false)}
                    style={{ flex: 1, cursor: 'pointer' }}
                />
            </div>
        )}
      </div>
    </div>
  );
};
