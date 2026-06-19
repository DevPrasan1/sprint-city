import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { Text } from '@react-three/drei';
import { useGameStore } from '../../stores/useGameStore';
import {
  ELEVATOR_INTERIOR,
  ELEVATOR_OFFSET_X,
  ELEVATOR_OFFSET_Z,
  WALL_HEIGHT,
  WALL_THICKNESS,
  PHASE_1_FLOOR_COUNT,
} from '../../config/constants';

export type ElevatorProps = {
  baseY: number; // y of the floor surface this elevator sits on
  floorIndex: number;
};

const HALF = ELEVATOR_INTERIOR / 2;
const SENSOR_HALF = HALF * 0.8;

export function Elevator({ baseY, floorIndex }: ElevatorProps) {
  const openElevatorPanel = useGameStore((s) => s.openElevatorPanel);
  const closeElevatorPanel = useGameStore((s) => s.closeElevatorPanel);
  const wallY = baseY + WALL_HEIGHT / 2;

  return (
    <>
      {/* South wall (back, holds the panel) */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider
          args={[HALF, WALL_HEIGHT / 2, WALL_THICKNESS / 2]}
          position={[ELEVATOR_OFFSET_X, wallY, ELEVATOR_OFFSET_Z - HALF]}
        />
        <mesh position={[ELEVATOR_OFFSET_X, wallY, ELEVATOR_OFFSET_Z - HALF]}>
          <boxGeometry args={[ELEVATOR_INTERIOR, WALL_HEIGHT, WALL_THICKNESS]} />
          <meshStandardMaterial color="#3a3a3a" />
        </mesh>
      </RigidBody>

      {/* West wall */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider
          args={[WALL_THICKNESS / 2, WALL_HEIGHT / 2, HALF]}
          position={[ELEVATOR_OFFSET_X - HALF, wallY, ELEVATOR_OFFSET_Z]}
        />
        <mesh position={[ELEVATOR_OFFSET_X - HALF, wallY, ELEVATOR_OFFSET_Z]}>
          <boxGeometry args={[WALL_THICKNESS, WALL_HEIGHT, ELEVATOR_INTERIOR]} />
          <meshStandardMaterial color="#3a3a3a" />
        </mesh>
      </RigidBody>

      {/* East wall */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider
          args={[WALL_THICKNESS / 2, WALL_HEIGHT / 2, HALF]}
          position={[ELEVATOR_OFFSET_X + HALF, wallY, ELEVATOR_OFFSET_Z]}
        />
        <mesh position={[ELEVATOR_OFFSET_X + HALF, wallY, ELEVATOR_OFFSET_Z]}>
          <boxGeometry args={[WALL_THICKNESS, WALL_HEIGHT, ELEVATOR_INTERIOR]} />
          <meshStandardMaterial color="#3a3a3a" />
        </mesh>
      </RigidBody>

      {/* Ceiling (north side stays open as the entrance) */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider
          args={[HALF, WALL_THICKNESS / 2, HALF]}
          position={[ELEVATOR_OFFSET_X, baseY + WALL_HEIGHT, ELEVATOR_OFFSET_Z]}
        />
        <mesh position={[ELEVATOR_OFFSET_X, baseY + WALL_HEIGHT, ELEVATOR_OFFSET_Z]}>
          <boxGeometry args={[ELEVATOR_INTERIOR, WALL_THICKNESS, ELEVATOR_INTERIOR]} />
          <meshStandardMaterial color="#3a3a3a" />
        </mesh>
      </RigidBody>

      {/* Panel with numbered floor buttons (decorative — selection happens via HUD) */}
      <Text
        position={[ELEVATOR_OFFSET_X, wallY + 0.4, ELEVATOR_OFFSET_Z - HALF + 0.05]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {Array.from({ length: PHASE_1_FLOOR_COUNT }, (_, i) => i).join('  ')}
      </Text>

      {/* Proximity sensor — opens the floor-select HUD when the player steps in */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider
          sensor
          args={[SENSOR_HALF, WALL_HEIGHT / 2, SENSOR_HALF]}
          position={[ELEVATOR_OFFSET_X, wallY, ELEVATOR_OFFSET_Z]}
          onIntersectionEnter={() => openElevatorPanel(floorIndex)}
          onIntersectionExit={() => closeElevatorPanel(floorIndex)}
        />
      </RigidBody>
    </>
  );
}
