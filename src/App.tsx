import { Canvas } from '@react-three/fiber';
import { KeyboardControls, type KeyboardControlsEntry } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { BuildingShell } from './components/world/BuildingShell';
import { Player } from './components/world/Player';
import { ElevatorPanel } from './components/ui/ElevatorPanel';
import { FadeOverlay } from './components/ui/FadeOverlay';
import { StickyHint } from './components/ui/StickyHint';

const keyboardMap: KeyboardControlsEntry[] = [
  { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
  { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
  { name: 'leftward', keys: ['ArrowLeft', 'KeyA'] },
  { name: 'rightward', keys: ['ArrowRight', 'KeyD'] },
  { name: 'jump', keys: ['Space'] },
  { name: 'run', keys: ['Shift'] },
];

function App() {
  return (
    <div className="relative w-full h-full">
      <KeyboardControls map={keyboardMap}>
        <Canvas camera={{ position: [0, 3, -6], fov: 50 }} shadows>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
          <Physics>
            <BuildingShell />
            <Player />
          </Physics>
        </Canvas>
      </KeyboardControls>
      <div className="absolute top-2 left-2 text-white bg-black/60 px-2 py-1 rounded text-sm">
        Sprint City — Phase 1
      </div>
      <FadeOverlay />
      <ElevatorPanel />
      <StickyHint />
    </div>
  );
}

export default App;
