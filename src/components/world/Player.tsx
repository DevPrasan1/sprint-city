import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import { Ecctrl, type EcctrlHandle } from 'ecctrl';
import { EcctrlCameraControls, type EcctrlCameraControlsHandle } from 'ecctrl/camera';

const CAPSULE_HALF_HEIGHT = 0.6;
const CAPSULE_RADIUS = 0.3;
const SPAWN_POSITION: [number, number, number] = [0, 1, -6];

export function Player() {
  const ecctrlRef = useRef<EcctrlHandle>(null);
  const cameraControlsRef = useRef<EcctrlCameraControlsHandle>(null);
  const [, getKeys] = useKeyboardControls();

  useFrame(() => {
    if (!ecctrlRef.current) return;

    const { forward, backward, leftward, rightward, jump, run } = getKeys();
    ecctrlRef.current.setMovement({ forward, backward, leftward, rightward, jump, run });

    if (!cameraControlsRef.current) return;
    const target = ecctrlRef.current.currPos;
    cameraControlsRef.current.moveTo(target.x, target.y, target.z, true);
  });

  return (
    <>
      <Ecctrl
        ref={ecctrlRef}
        position={SPAWN_POSITION}
        capsuleHalfHeight={CAPSULE_HALF_HEIGHT}
        capsuleRadius={CAPSULE_RADIUS}
      >
        <mesh castShadow>
          <capsuleGeometry args={[CAPSULE_RADIUS, CAPSULE_HALF_HEIGHT * 2, 4, 8]} />
          <meshStandardMaterial color="dodgerblue" />
        </mesh>
      </Ecctrl>
      <EcctrlCameraControls ref={cameraControlsRef} makeDefault smoothTime={0.1} />
    </>
  );
}
