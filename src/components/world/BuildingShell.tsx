import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { Text } from '@react-three/drei';
import { Corkboard } from './Corkboard';
import { Stairs } from './Stairs';
import {
  ROOM_SIZE,
  WALL_HEIGHT,
  WALL_THICKNESS,
  FLOOR_THICKNESS,
  FLOOR_PITCH,
  COLOR_NORTH_WALL,
  COLOR_WALL,
  COLOR_FLOOR,
  CORKBOARD_INSET,
  CORKBOARD_HEIGHT,
  STAIRWELL_SIZE,
  STAIRWELL_OFFSET_X,
  STAIRWELL_OFFSET_Z,
  PHASE_1_FLOOR_COUNT,
  PHASE_1_FLOOR_NAMES,
} from '../../config/constants';

const HALF_ROOM = ROOM_SIZE / 2;

function slabY(floorIndex: number): number {
  return floorIndex * FLOOR_PITCH;
}

type SlabProps = {
  y: number;
  hasHole: boolean;
};

function Slab({ y, hasHole }: SlabProps) {
  if (!hasHole) {
    return (
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[HALF_ROOM, FLOOR_THICKNESS / 2, HALF_ROOM]} position={[0, y, 0]} />
        <mesh position={[0, y, 0]} receiveShadow>
          <boxGeometry args={[ROOM_SIZE, FLOOR_THICKNESS, ROOM_SIZE]} />
          <meshStandardMaterial color={COLOR_FLOOR} />
        </mesh>
      </RigidBody>
    );
  }

  // Frame the slab around the stairwell hole with four rectangular pieces.
  const holeHalf = STAIRWELL_SIZE / 2;
  const holeMinX = STAIRWELL_OFFSET_X - holeHalf;
  const holeMaxX = STAIRWELL_OFFSET_X + holeHalf;
  const holeMinZ = STAIRWELL_OFFSET_Z - holeHalf;
  const holeMaxZ = STAIRWELL_OFFSET_Z + holeHalf;

  const southDepth = holeMinZ + HALF_ROOM;
  const northDepth = HALF_ROOM - holeMaxZ;
  const westWidth = holeMinX + HALF_ROOM;
  const eastWidth = HALF_ROOM - holeMaxX;

  const pieces: { size: [number, number, number]; pos: [number, number, number] }[] = [
    { size: [ROOM_SIZE, FLOOR_THICKNESS, southDepth], pos: [0, y, -HALF_ROOM + southDepth / 2] },
    { size: [ROOM_SIZE, FLOOR_THICKNESS, northDepth], pos: [0, y, HALF_ROOM - northDepth / 2] },
    {
      size: [westWidth, FLOOR_THICKNESS, STAIRWELL_SIZE],
      pos: [-HALF_ROOM + westWidth / 2, y, STAIRWELL_OFFSET_Z],
    },
    {
      size: [eastWidth, FLOOR_THICKNESS, STAIRWELL_SIZE],
      pos: [HALF_ROOM - eastWidth / 2, y, STAIRWELL_OFFSET_Z],
    },
  ];

  return (
    <>
      {pieces.map((piece, i) => (
        <RigidBody key={i} type="fixed" colliders={false}>
          <CuboidCollider
            args={[piece.size[0] / 2, piece.size[1] / 2, piece.size[2] / 2]}
            position={piece.pos}
          />
          <mesh position={piece.pos} receiveShadow>
            <boxGeometry args={piece.size} />
            <meshStandardMaterial color={COLOR_FLOOR} />
          </mesh>
        </RigidBody>
      ))}
    </>
  );
}

type FloorRoomProps = {
  floorIndex: number;
};

function FloorRoom({ floorIndex }: FloorRoomProps) {
  const baseY = slabY(floorIndex) + FLOOR_THICKNESS / 2;
  const wallCenterY = baseY + WALL_HEIGHT / 2;
  const isTopFloor = floorIndex === PHASE_1_FLOOR_COUNT - 1;

  return (
    <>
      {/* North wall (tinted) */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[HALF_ROOM, WALL_HEIGHT / 2, WALL_THICKNESS / 2]} position={[0, wallCenterY, HALF_ROOM]} />
        <mesh position={[0, wallCenterY, HALF_ROOM]}>
          <boxGeometry args={[ROOM_SIZE, WALL_HEIGHT, WALL_THICKNESS]} />
          <meshStandardMaterial color={COLOR_NORTH_WALL} />
        </mesh>
      </RigidBody>
      <Corkboard
        position={[0, wallCenterY, HALF_ROOM - WALL_THICKNESS / 2 - CORKBOARD_INSET]}
        rotation={[0, 0, 0]}
      />

      {/* South wall (entrance side, bare) */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[HALF_ROOM, WALL_HEIGHT / 2, WALL_THICKNESS / 2]} position={[0, wallCenterY, -HALF_ROOM]} />
        <mesh position={[0, wallCenterY, -HALF_ROOM]}>
          <boxGeometry args={[ROOM_SIZE, WALL_HEIGHT, WALL_THICKNESS]} />
          <meshStandardMaterial color={COLOR_WALL} />
        </mesh>
      </RigidBody>

      {/* East wall */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[WALL_THICKNESS / 2, WALL_HEIGHT / 2, HALF_ROOM]} position={[HALF_ROOM, wallCenterY, 0]} />
        <mesh position={[HALF_ROOM, wallCenterY, 0]}>
          <boxGeometry args={[WALL_THICKNESS, WALL_HEIGHT, ROOM_SIZE]} />
          <meshStandardMaterial color={COLOR_WALL} />
        </mesh>
      </RigidBody>
      <Corkboard
        position={[HALF_ROOM - WALL_THICKNESS / 2 - CORKBOARD_INSET, wallCenterY, 0]}
        rotation={[0, -Math.PI / 2, 0]}
      />

      {/* West wall */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[WALL_THICKNESS / 2, WALL_HEIGHT / 2, HALF_ROOM]} position={[-HALF_ROOM, wallCenterY, 0]} />
        <mesh position={[-HALF_ROOM, wallCenterY, 0]}>
          <boxGeometry args={[WALL_THICKNESS, WALL_HEIGHT, ROOM_SIZE]} />
          <meshStandardMaterial color={COLOR_WALL} />
        </mesh>
      </RigidBody>
      <Corkboard
        position={[-HALF_ROOM + WALL_THICKNESS / 2 + CORKBOARD_INSET, wallCenterY, 0]}
        rotation={[0, Math.PI / 2, 0]}
      />

      <Text
        position={[0, baseY + WALL_HEIGHT - CORKBOARD_HEIGHT, 0]}
        fontSize={1}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {PHASE_1_FLOOR_NAMES[floorIndex]}
      </Text>

      {!isTopFloor && <Stairs baseY={baseY} />}
    </>
  );
}

export function BuildingShell() {
  return (
    <>
      {Array.from({ length: PHASE_1_FLOOR_COUNT + 1 }, (_, i) => (
        <Slab key={i} y={slabY(i)} hasHole={i > 0 && i < PHASE_1_FLOOR_COUNT} />
      ))}
      {Array.from({ length: PHASE_1_FLOOR_COUNT }, (_, i) => (
        <FloorRoom key={i} floorIndex={i} />
      ))}
    </>
  );
}
