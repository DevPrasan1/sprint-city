import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import * as THREE from 'three';
import { Ecctrl, type EcctrlHandle } from 'ecctrl';
import { EcctrlCameraControls, type EcctrlCameraControlsHandle } from 'ecctrl/camera';
import { EcctrlAnimationStateController, useEcctrlAnimationStore } from 'ecctrl';
import { useGameStore } from '../../stores/useGameStore';
import { useCharacterStore } from '../../stores/useCharacterStore';
import { CharacterModel, type CharacterClipName } from './CharacterModel';
import {
  ELEVATOR_OFFSET_X,
  ELEVATOR_OFFSET_Z,
  ELEVATOR_LANDING_CLEARANCE,
  FLOOR_PITCH,
  FLOOR_THICKNESS,
  FADE_DURATION_MS,
  PLAYER_MODEL_Y_OFFSET,
  CAMERA_DISTANCE,
  CAMERA_HEIGHT,
  CAMERA_LOOK_HEIGHT,
  PLAYER_TURN_SPEED,
} from '../../config/constants';

const CAPSULE_HALF_HEIGHT = 0.6;
const CAPSULE_RADIUS = 0.3;
const SPAWN_POSITION: [number, number, number] = [0, 1, -6];

const CLIP_BY_ANIMATION_STATE: Record<string, CharacterClipName> = {
  IDLE: 'Idle',
  WALK: 'Walk',
  RUN: 'Run',
  JUMP_START: 'Idle',
  JUMP_IDLE: 'Idle',
  JUMP_FALL: 'Idle',
  JUMP_LAND: 'Idle',
};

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
  const animationState = useEcctrlAnimationStore((s) => s.animationState);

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

  const cameraEye = useRef(new THREE.Vector3());
  const cameraTarget = useRef(new THREE.Vector3());
  const turnAngle = useRef(0); // radians, 0 = +Z, matches character's initial facing
  const forwardDir = useRef(new THREE.Vector3(0, 0, 1));

  useFrame((_, delta) => {
    if (!ecctrlRef.current) return;

    const { forward, backward, leftward, rightward, jump, run } = getKeys();

    // Left/right arrows turn the character in place (tank-style); forward/back move along that facing.
    if (leftward) turnAngle.current += PLAYER_TURN_SPEED * delta;
    if (rightward) turnAngle.current -= PLAYER_TURN_SPEED * delta;
    forwardDir.current.set(Math.sin(turnAngle.current), 0, Math.cos(turnAngle.current));
    ecctrlRef.current.setForwardDir(forwardDir.current);
    ecctrlRef.current.setMovement({ forward, backward, leftward: false, rightward: false, jump, run });

    const position = ecctrlRef.current.currPos;
    setPlayerPosition({ x: position.x, y: position.y, z: position.z });

    if (!cameraControlsRef.current) return;

    // GTA-style chase camera: sit behind the character's facing direction (bodyZAxis) and look at them.
    const facing = ecctrlRef.current.bodyZAxis;
    cameraEye.current
      .copy(position)
      .addScaledVector(facing, -CAMERA_DISTANCE)
      .setY(position.y + CAMERA_HEIGHT);
    cameraTarget.current.set(position.x, position.y + CAMERA_LOOK_HEIGHT, position.z);

    cameraControlsRef.current.setLookAt(
      cameraEye.current.x,
      cameraEye.current.y,
      cameraEye.current.z,
      cameraTarget.current.x,
      cameraTarget.current.y,
      cameraTarget.current.z,
      true,
    );
  });

  return (
    <>
      <Ecctrl
        ref={ecctrlRef}
        position={SPAWN_POSITION}
        capsuleHalfHeight={CAPSULE_HALF_HEIGHT}
        capsuleRadius={CAPSULE_RADIUS}
        lockForward
        useCustomForward
      >
        <CharacterModel
          characterId={playerCharacter}
          yOffset={PLAYER_MODEL_Y_OFFSET}
          clip={CLIP_BY_ANIMATION_STATE[animationState] ?? 'Idle'}
        />
      </Ecctrl>
      <EcctrlAnimationStateController ecctrl={ecctrlRef} />
      <EcctrlCameraControls
        ref={cameraControlsRef}
        makeDefault
        smoothTime={0.1}
        azimuthRotateSpeed={0}
        polarRotateSpeed={0}
        truckSpeed={0}
        dollySpeed={0}
        dollyToCursor={false}
      />
    </>
  );
}
