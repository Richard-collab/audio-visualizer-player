import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { Wave } from './Wave';

export const VisualizerScene: React.FC = () => {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#111' }}>
      <Canvas shadows camera={{ position: [0, 8, 12], fov: 50 }}>
        {/* Ambient light for base visibility */}
        <ambientLight intensity={0.2} />

        {/* Directional Light from "Front Left"
            Front = +Z (for viewer), Left = -X.
            So Position: [-X, Y, Z]
        */}
        <directionalLight
          position={[-10, 10, 10]}
          intensity={2}
          castShadow
          color="#ffffff"
        />

        {/* Add a point light to enhance the "beam" feel */}
        <spotLight
            position={[-15, 10, 15]}
            angle={0.3}
            penumbra={1}
            intensity={5}
            castShadow
        />

        <Wave />

        {/* Background elements */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

        {/* Controls for debugging/viewing */}
        <OrbitControls maxPolarAngle={Math.PI / 2 - 0.1} />
      </Canvas>
    </div>
  );
};
