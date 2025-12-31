import React from 'react';
import { SvgWave } from './SvgWave';

// A simple component for the perspective grid lines
const PerspectiveGridLine: React.FC<{ top: string; opacity: number }> = ({ top, opacity }) => {
    return (
        <div
            className="perspective-grid-line"
            style={{
                position: 'absolute',
                background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.15) 30%, rgba(255,255,255,0.15) 70%, rgba(255,255,255,0) 100%)',
                height: '1px',
                width: '200%',
                left: '-50%',
                transformStyle: 'preserve-3d',
                top: top,
                opacity: opacity,
            }}
        />
    );
};


export const VisualizerScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 bg-background-dark waveform-perspective">
        {/* Background Glows */}
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px] pointer-events-none z-0"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[100px] pointer-events-none z-0"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 blur-[60px] rounded-full z-0 pointer-events-none glow-effect"></div>


        <div className="w-full h-full relative flex items-center justify-center">
            <div className="waveform-stage w-full h-full relative">
                {/* Grid lines - CSS implementation for now */}
                <div className="absolute inset-0 pointer-events-none" style={{ transform: 'translateZ(-50px)' }}>
                    <div className="absolute top-[-20%] left-[20%] w-[1px] h-[140%] bg-gradient-to-b from-white/0 via-white/10 to-white/0 transform"></div>
                    <div className="absolute top-[-20%] left-[50%] w-[1px] h-[140%] bg-gradient-to-b from-white/0 via-white/10 to-white/0 transform"></div>
                    <div className="absolute top-[-20%] right-[20%] w-[1px] h-[140%] bg-gradient-to-b from-white/0 via-white/10 to-white/0 transform"></div>
                    <PerspectiveGridLine top="10%" opacity={0.1} />
                    <PerspectiveGridLine top="30%" opacity={0.2} />
                    <PerspectiveGridLine top="50%" opacity={0.3} />
                    <PerspectiveGridLine top="70%" opacity={0.2} />
                    <PerspectiveGridLine top="90%" opacity={0.1} />
                </div>

                <div className="absolute inset-0 overflow-hidden">
                    <SvgWave />
                </div>
            </div>
        </div>
    </div>
  );
};
