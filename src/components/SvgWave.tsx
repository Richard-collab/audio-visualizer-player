import React from 'react';
import { useAudio } from '../context/AudioContext';

export const SvgWave: React.FC = () => {
  const { audioController } = useAudio();

  // In a real implementation, you would use the audio data
  // to dynamically generate the path 'd' attribute.
  // For this example, we'll use the static paths from the HTML.

  return (
    <div className="wave-container-move h-full flex items-center">
      <div className="w-1/2 h-full relative flex items-center justify-center">
        <svg className="w-full h-[180px] drop-shadow-[0_0_15px_rgba(255,77,77,0.4)]" preserveAspectRatio="none" viewBox="0 0 400 100">
          <defs>
            <linearGradient id="gradWave" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#FF4D4D', stopOpacity: 0.8 }}></stop>
              <stop offset="50%" style={{ stopColor: '#aa4d9c', stopOpacity: 1 }}></stop>
              <stop offset="100%" style={{ stopColor: '#4D94FF', stopOpacity: 0.8 }}></stop>
            </linearGradient>
          </defs>
          <path d="M0,50 Q25,20 50,50 T100,50 T150,50 T200,50 T250,50 T300,50 T350,50 T400,50" fill="none" stroke="url(#gradWave)" strokeLinecap="round" strokeWidth="2" style={{ opacity: 0.3 }}></path>
          <path d="M0,50 C20,10 40,90 60,50 C80,20 100,80 120,50 C140,30 160,70 180,50 C200,20 220,80 240,50 C260,30 280,70 300,50 C320,10 340,90 360,50 C380,20 400,80 420,50" fill="none" stroke="url(#gradWave)" strokeLinecap="round" strokeWidth="4"></path>
          <path d="M0,50 C30,70 50,30 70,50 C90,80 110,20 130,50 C150,70 170,30 190,50 C210,80 230,20 250,50 C270,70 290,30 310,50 C330,80 350,20 370,50 C390,70 410,30 430,50" fill="none" stroke="url(#gradWave)" strokeLinecap="round" strokeWidth="2" style={{ opacity: 0.6 }}></path>
        </svg>
      </div>
      <div className="w-1/2 h-full relative flex items-center justify-center">
        <svg className="w-full h-[180px] drop-shadow-[0_0_15px_rgba(255,77,77,0.4)]" preserveAspectRatio="none" viewBox="0 0 400 100">
          <path d="M0,50 Q25,20 50,50 T100,50 T150,50 T200,50 T250,50 T300,50 T350,50 T400,50" fill="none" stroke="url(#gradWave)" strokeLinecap="round" strokeWidth="2" style={{ opacity: 0.3 }}></path>
          <path d="M0,50 C20,10 40,90 60,50 C80,20 100,80 120,50 C140,30 160,70 180,50 C200,20 220,80 240,50 C260,30 280,70 300,50 C320,10 340,90 360,50 C380,20 400,80 420,50" fill="none" stroke="url(#gradWave)" strokeLinecap="round" strokeWidth="4"></path>
          <path d="M0,50 C30,70 50,30 70,50 C90,80 110,20 130,50 C150,70 170,30 190,50 C210,80 230,20 250,50 C270,70 290,30 310,50 C330,80 350,20 370,50 C390,70 410,30 430,50" fill="none" stroke="url(#gradWave)" strokeLinecap="round" strokeWidth="2" style={{ opacity: 0.6 }}></path>
        </svg>
      </div>
    </div>
  );
};
