import { Canvas } from '@react-three/fiber';
import { KeyboardControls, type KeyboardControlsEntry, Environment, Sky } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { BuildingShell } from './components/world/BuildingShell';
import { Player } from './components/world/Player';
import { ElevatorPanel } from './components/ui/ElevatorPanel';
import { FadeOverlay } from './components/ui/FadeOverlay';
import { StickyHint } from './components/ui/StickyHint';
import { HUD } from './components/ui/HUD';
import { CharacterSelect } from './components/ui/CharacterSelect';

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
          <Sky sunPosition={[10, 20, 10]} />
          <Environment preset="city" />
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
          <Physics>
            <BuildingShell />
            <Player />
          </Physics>
        </Canvas>
      </KeyboardControls>
      <HUD />
      <FadeOverlay />
      <ElevatorPanel />
      <StickyHint />
      <CharacterSelect />
    </div>
  );
}

export default App;
