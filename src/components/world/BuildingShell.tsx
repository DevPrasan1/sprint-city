import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { Text } from '@react-three/drei';
import { Corkboard } from './Corkboard';
import { StickyWall } from './StickyWall';
import { Stairs } from './Stairs';
// import { Elevator } from './Elevator'; // temporarily hidden — see usage below
import { Desk } from './Desk';
import { NPC } from './NPC';
import {
  ROOM_SIZE,
  WALL_HEIGHT,
  WALL_THICKNESS,
  FLOOR_THICKNESS,
  FLOOR_PITCH,
  COLOR_NORTH_WALL,
  COLOR_WALL,
  COLOR_FLOOR,
  WALL_OPACITY,
  CORKBOARD_INSET,
  CORKBOARD_HEIGHT,
  STAIRWELL_SIZE,
  STAIRWELL_OFFSET_X,
  STAIRWELL_OFFSET_Z,
  ELEVATOR_OFFSET_X,
  ELEVATOR_OFFSET_Z,
  PHASE_1_FLOOR_COUNT,
  PHASE_1_FLOOR_NAMES,
  LOBBY_ROOM_SIZE,
  LOBBY_WALL_COLOR,
  LOBBY_NORTH_WALL_COLOR,
  LOBBY_POINT_LIGHT_INTENSITY,
  LOBBY_POINT_LIGHT_DISTANCE,
  STICKIES_PER_LOBBY_PAGE,
  NPC_CAPSULE_HALF_HEIGHT,
  NPC_CAPSULE_RADIUS,
  NPC_WAYPOINTS,
} from '../../config/constants';
import { NPC_CHARACTER_VARIANTS } from '../../lib/characters';

const HALF_ROOM = ROOM_SIZE / 2;
const STICKIES_PER_WALL = STICKIES_PER_LOBBY_PAGE / 3;

function slabY(floorIndex: number): number {
  return floorIndex * FLOOR_PITCH;
}

type SlabProps = {
  y: number;
  hasHole: boolean;
  roomSize?: number;
};

function Slab({ y, hasHole, roomSize = ROOM_SIZE }: SlabProps) {
  if (!hasHole) {
    const half = roomSize / 2;
    return (
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[half, FLOOR_THICKNESS / 2, half]} position={[0, y, 0]} />
        <mesh position={[0, y, 0]} receiveShadow>
          <boxGeometry args={[roomSize, FLOOR_THICKNESS, roomSize]} />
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
  const isLobby = floorIndex === 0;
  const roomSize = isLobby ? LOBBY_ROOM_SIZE : ROOM_SIZE;
  const half = roomSize / 2;
  const wallColor = isLobby ? LOBBY_WALL_COLOR : COLOR_WALL;
  const northWallColor = isLobby ? LOBBY_NORTH_WALL_COLOR : COLOR_NORTH_WALL;
  const baseY = slabY(floorIndex) + FLOOR_THICKNESS / 2;
  const wallCenterY = baseY + WALL_HEIGHT / 2;
  const isTopFloor = floorIndex === PHASE_1_FLOOR_COUNT - 1;

  return (
    <>
      {/* North wall (tinted) */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[half, WALL_HEIGHT / 2, WALL_THICKNESS / 2]} position={[0, wallCenterY, half]} />
        <mesh position={[0, wallCenterY, half]}>
          <boxGeometry args={[roomSize, WALL_HEIGHT, WALL_THICKNESS]} />
          <meshStandardMaterial color={northWallColor} transparent opacity={WALL_OPACITY} />
        </mesh>
      </RigidBody>
      {isLobby ? (
        <StickyWall
          position={[0, wallCenterY, half - WALL_THICKNESS / 2 - CORKBOARD_INSET]}
          rotation={[0, 0, 0]}
          startIssueNumber={1}
        />
      ) : (
        <Corkboard position={[0, wallCenterY, half - WALL_THICKNESS / 2 - CORKBOARD_INSET]} rotation={[0, 0, 0]} />
      )}

      {/* South wall (entrance side, bare) */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[half, WALL_HEIGHT / 2, WALL_THICKNESS / 2]} position={[0, wallCenterY, -half]} />
        <mesh position={[0, wallCenterY, -half]}>
          <boxGeometry args={[roomSize, WALL_HEIGHT, WALL_THICKNESS]} />
          <meshStandardMaterial color={wallColor} transparent opacity={WALL_OPACITY} />
        </mesh>
      </RigidBody>

      {/* East wall */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[WALL_THICKNESS / 2, WALL_HEIGHT / 2, half]} position={[half, wallCenterY, 0]} />
        <mesh position={[half, wallCenterY, 0]}>
          <boxGeometry args={[WALL_THICKNESS, WALL_HEIGHT, roomSize]} />
          <meshStandardMaterial color={wallColor} transparent opacity={WALL_OPACITY} />
        </mesh>
      </RigidBody>
      {isLobby ? (
        <StickyWall
          position={[half - WALL_THICKNESS / 2 - CORKBOARD_INSET, wallCenterY, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          startIssueNumber={1 + STICKIES_PER_WALL}
        />
      ) : (
        <Corkboard
          position={[half - WALL_THICKNESS / 2 - CORKBOARD_INSET, wallCenterY, 0]}
          rotation={[0, -Math.PI / 2, 0]}
        />
      )}

      {/* West wall */}
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[WALL_THICKNESS / 2, WALL_HEIGHT / 2, half]} position={[-half, wallCenterY, 0]} />
        <mesh position={[-half, wallCenterY, 0]}>
          <boxGeometry args={[WALL_THICKNESS, WALL_HEIGHT, roomSize]} />
          <meshStandardMaterial color={wallColor} transparent opacity={WALL_OPACITY} />
        </mesh>
      </RigidBody>
      {isLobby ? (
        <StickyWall
          position={[-half + WALL_THICKNESS / 2 + CORKBOARD_INSET, wallCenterY, 0]}
          rotation={[0, Math.PI / 2, 0]}
          startIssueNumber={1 + STICKIES_PER_WALL * 2}
        />
      ) : (
        <Corkboard
          position={[-half + WALL_THICKNESS / 2 + CORKBOARD_INSET, wallCenterY, 0]}
          rotation={[0, Math.PI / 2, 0]}
        />
      )}

      {isLobby ? (
        <>
          <pointLight
            position={[0, baseY + WALL_HEIGHT - 1, 0]}
            intensity={LOBBY_POINT_LIGHT_INTENSITY}
            distance={LOBBY_POINT_LIGHT_DISTANCE}
          />
          <Text
            position={[ELEVATOR_OFFSET_X, baseY + WALL_HEIGHT - 0.5, ELEVATOR_OFFSET_Z + 1.6]}
            fontSize={0.6}
            color="#1a1a1a"
            anchorX="center"
            anchorY="middle"
          >
            Sprint City Lobby
          </Text>
        </>
      ) : (
        <Text
          position={[0, baseY + WALL_HEIGHT - CORKBOARD_HEIGHT, 0]}
          fontSize={1}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {PHASE_1_FLOOR_NAMES[floorIndex]}
        </Text>
      )}

      {!isTopFloor && <Stairs baseY={baseY} />}
      {/* Elevator temporarily hidden — not working correctly yet, keep the component intact */}
      {/* <Elevator baseY={baseY} floorIndex={floorIndex} /> */}

      {!isLobby && (
        <>
          <Desk position={[0, baseY + 0.5, 0]} />
          <NPC
            y={baseY + NPC_CAPSULE_HALF_HEIGHT + NPC_CAPSULE_RADIUS}
            waypoints={[[0, -1.2]]}
            isSeated
            characterId={NPC_CHARACTER_VARIANTS[0]}
          />
          <NPC
            y={baseY + NPC_CAPSULE_HALF_HEIGHT + NPC_CAPSULE_RADIUS}
            waypoints={NPC_WAYPOINTS}
            startWaypointIndex={0}
            characterId={NPC_CHARACTER_VARIANTS[1]}
          />
          <NPC
            y={baseY + NPC_CAPSULE_HALF_HEIGHT + NPC_CAPSULE_RADIUS}
            waypoints={NPC_WAYPOINTS}
            startWaypointIndex={2}
            characterId={NPC_CHARACTER_VARIANTS[2]}
          />
        </>
      )}
    </>
  );
}

export function BuildingShell() {
  return (
    <>
      {Array.from({ length: PHASE_1_FLOOR_COUNT + 1 }, (_, i) => (
        <Slab key={i} y={slabY(i)} hasHole={i > 0 && i < PHASE_1_FLOOR_COUNT} roomSize={i === 0 ? LOBBY_ROOM_SIZE : ROOM_SIZE} />
      ))}
      {Array.from({ length: PHASE_1_FLOOR_COUNT }, (_, i) => (
        <FloorRoom key={i} floorIndex={i} />
      ))}
    </>
  );
}
