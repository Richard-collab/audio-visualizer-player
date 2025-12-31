import { AudioProvider } from './context/AudioContext';
import { VisualizerScene } from './components/VisualizerScene';
import { UIOverlay } from './components/UIOverlay';
import './App.css';

function App() {
  return (
    <AudioProvider>
      <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
        <UIOverlay />
        <VisualizerScene />
      </div>
    </AudioProvider>
  );
}

export default App;
