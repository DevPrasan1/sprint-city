import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import { Ecctrl, type EcctrlHandle } from 'ecctrl';
import { EcctrlCameraControls, type EcctrlCameraControlsHandle } from 'ecctrl/camera';
import { useGameStore } from '../../stores/useGameStore';
import { useCharacterStore } from '../../stores/useCharacterStore';
import { CharacterModel } from './CharacterModel';
import {
  ELEVATOR_OFFSET_X,
  ELEVATOR_OFFSET_Z,
  ELEVATOR_LANDING_CLEARANCE,
  FLOOR_PITCH,
  FLOOR_THICKNESS,
  FADE_DURATION_MS,
  PLAYER_MODEL_Y_OFFSET,
} from '../../config/constants';

const CAPSULE_HALF_HEIGHT = 0.6;
const CAPSULE_RADIUS = 0.3;
const SPAWN_POSITION: [number, number, number] = [0, 1, -6];

function elevatorLandingPosition(floor: number): { x: number; y: number; z: number } {
  const baseY = floor * FLOOR_PITCH + FLOOR_THICKNESS / 2;
  return { x: ELEVATOR_OFFSET_X, y: baseY + ELEVATOR_LANDING_CLEARANCE, z: ELEVATOR_OFFSET_Z };
}

export function Player() {
  const ecctrlRef = useRef<EcctrlHandle>(null);
  const cameraControlsRef = useRef<EcctrlCameraControlsHandle>(null);
  const [, getKeys] = useKeyboardControls();
  const pendingTeleportFloor = useGameStore((s) => s.pendingTeleportFloor);
  const resolveTeleport = useGameStore((s) => s.resolveTeleport);
  const endFade = useGameStore((s) => s.endFade);
  const setPlayerPosition = useGameStore((s) => s.setPlayerPosition);
  const playerCharacter = useCharacterStore((s) => s.playerCharacter);

  useEffect(() => {
    if (pendingTeleportFloor === null) return;

    const moveTimeout = setTimeout(() => {
      ecctrlRef.current?.body?.setTranslation(elevatorLandingPosition(pendingTeleportFloor), true);
      resolveTeleport(pendingTeleportFloor);
    }, FADE_DURATION_MS);

    const fadeOutTimeout = setTimeout(() => endFade(), FADE_DURATION_MS * 2);

    return () => {
      clearTimeout(moveTimeout);
      clearTimeout(fadeOutTimeout);
    };
  }, [pendingTeleportFloor, resolveTeleport, endFade]);

  useFrame(() => {
    if (!ecctrlRef.current) return;

    const { forward, backward, leftward, rightward, jump, run } = getKeys();
    ecctrlRef.current.setMovement({ forward, backward, leftward, rightward, jump, run });

    const position = ecctrlRef.current.currPos;
    setPlayerPosition({ x: position.x, y: position.y, z: position.z });

    if (!cameraControlsRef.current) return;
    cameraControlsRef.current.moveTo(position.x, position.y, position.z, true);
  });

  return (
    <>
      <Ecctrl
        ref={ecctrlRef}
        position={SPAWN_POSITION}
        capsuleHalfHeight={CAPSULE_HALF_HEIGHT}
        capsuleRadius={CAPSULE_RADIUS}
      >
        <CharacterModel characterId={playerCharacter} yOffset={PLAYER_MODEL_Y_OFFSET} />
      </Ecctrl>
      <EcctrlCameraControls ref={cameraControlsRef} makeDefault smoothTime={0.1} />
    </>
  );
}
