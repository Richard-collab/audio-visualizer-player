import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useAudio } from '../context/AudioContext';
import { WARM_COLOR, COOL_COLOR } from '../audio/AudioController';

// Shader injection to modify the vertex position for the wave effect
const waveShader = {
  uniforms: {
    uTime: { value: 0 },
    uAudioIntensity: { value: 0 },
    uColor: { value: new THREE.Color(COOL_COLOR) }
  },
  onBeforeCompile: (shader: THREE.WebGLProgramParametersWithUniforms) => {
    shader.uniforms.uTime = waveShader.uniforms.uTime;
    shader.uniforms.uAudioIntensity = waveShader.uniforms.uAudioIntensity;

    shader.vertexShader = `
      uniform float uTime;
      uniform float uAudioIntensity;

      // Simplex noise or simple sine waves for the sea effect
      // We want diagonal movement: Far Left (-x, -z) to Near Right (+x, +z)
      // So wave moves in direction (1, 1)

      ${shader.vertexShader}
    `;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
        #include <begin_vertex>

        float time = uTime * 2.0;

        // Diagonal coordinates
        float waveInput = (position.x + position.z) * 0.5;
        // Or dot product with direction (1,1) normalized

        // Main rolling wave
        float wave = sin(waveInput * 1.5 - time) * 1.0;

        // Secondary ripples
        float ripples = sin(waveInput * 5.0 - time * 2.0) * 0.2;

        // Modulate height by audio intensity
        float displacement = (wave + ripples) * (0.5 + uAudioIntensity * 2.0);

        transformed.y += displacement;
      `
    );
  }
};

export const Wave: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { audioController, colorTheme } = useAudio();

  // Frequency data buffer
  const dataArray = useMemo(() => new Uint8Array(128), []);

  // Update uniforms
  useFrame((state) => {
    if (!meshRef.current) return;

    // Update time
    waveShader.uniforms.uTime.value = state.clock.elapsedTime;

    // Get Audio Data
    if (audioController) {
        audioController.getFrequencyData(dataArray);

        // Calculate average intensity (simple energy detection)
        let sum = 0;
        // Focus on bass/low-mids for the main wave power (first 30 bins)
        for (let i = 0; i < 30; i++) {
            sum += dataArray[i];
        }
        const average = sum / 30; // 0-255
        const normalized = average / 255;

        // Smoothly interpolate for less jitter (optional, but good for waves)
        // Current: direct mapping
        waveShader.uniforms.uAudioIntensity.value = THREE.MathUtils.lerp(
            waveShader.uniforms.uAudioIntensity.value,
            normalized,
            0.1
        );
    }
  });

  // React to color theme changes
  const materialColor = useMemo(() => {
      return colorTheme === 'warm' ? WARM_COLOR : COOL_COLOR;
  }, [colorTheme]);

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} receiveShadow castShadow>
      <planeGeometry args={[40, 40, 128, 128]} />
      <meshStandardMaterial
        color={materialColor}
        side={THREE.DoubleSide}
        roughness={0.2}
        metalness={0.6}
        onBeforeCompile={waveShader.onBeforeCompile}
        flatShading={false}
      />
    </mesh>
  );
};
