import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CapsuleCollider, type RapierRigidBody } from '@react-three/rapier';
import { CharacterModel } from './CharacterModel';
import type { CharacterId } from '../../lib/characters';
import {
  NPC_CAPSULE_RADIUS,
  NPC_CAPSULE_HALF_HEIGHT,
  NPC_MODEL_Y_OFFSET,
  NPC_SPEED,
  NPC_PAUSE_SECONDS,
} from '../../config/constants';

export type NPCProps = {
  /** y position the NPC walks at (floor surface + capsule clearance) */
  y: number;
  /** patrol waypoints in floor-local [x, z]; a seated NPC passes a single waypoint and never moves */
  waypoints: [number, number][];
  startWaypointIndex?: number;
  isSeated?: boolean;
  characterId: CharacterId;
};

export function NPC({ y, waypoints, startWaypointIndex = 0, isSeated = false, characterId }: NPCProps) {
  const bodyRef = useRef<RapierRigidBody>(null);
  const targetIndex = useRef(startWaypointIndex % waypoints.length);
  const pauseRemaining = useRef(0);
  const [startX, startZ] = waypoints[targetIndex.current];
  const [isMoving, setIsMoving] = useState(false);

  useFrame((_, delta) => {
    if (isSeated || !bodyRef.current) return;

    const current = bodyRef.current.translation();

    if (pauseRemaining.current > 0) {
      pauseRemaining.current -= delta;
      if (isMoving) setIsMoving(false);
      return;
    }

    const [tx, tz] = waypoints[targetIndex.current];
    const dx = tx - current.x;
    const dz = tz - current.z;
    const distance = Math.hypot(dx, dz);

    if (distance < 0.1) {
      pauseRemaining.current = NPC_PAUSE_SECONDS;
      targetIndex.current = (targetIndex.current + 1) % waypoints.length;
      if (isMoving) setIsMoving(false);
      return;
    }

    const step = Math.min(NPC_SPEED * delta, distance);
    bodyRef.current.setNextKinematicTranslation({
      x: current.x + (dx / distance) * step,
      y: current.y,
      z: current.z + (dz / distance) * step,
    });
    if (!isMoving) setIsMoving(true);
  });

  return (
    <RigidBody
      ref={bodyRef}
      type={isSeated ? 'fixed' : 'kinematicPosition'}
      colliders={false}
      position={[startX, y, startZ]}
    >
      <CapsuleCollider args={[NPC_CAPSULE_HALF_HEIGHT, NPC_CAPSULE_RADIUS]} />
      <CharacterModel
        characterId={characterId}
        yOffset={NPC_MODEL_Y_OFFSET}
        clip={isSeated ? 'Idle' : isMoving ? 'Walk' : 'Idle'}
      />
    </RigidBody>
  );
}
