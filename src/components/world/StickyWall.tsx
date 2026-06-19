import { Sticky } from './Sticky';
import {
  LOBBY_CORKBOARD_WIDTH,
  LOBBY_CORKBOARD_HEIGHT,
  COLOR_CORKBOARD,
  STICKY_WIDTH,
  STICKY_HEIGHT,
  STICKY_GRID_COLS,
  STICKY_GRID_ROWS,
  STICKY_GRID_GAP_X,
  STICKY_GRID_GAP_Y,
  STICKY_PIN_DEPTH,
} from '../../config/constants';

export type StickyWallProps = {
  position: [number, number, number];
  rotation: [number, number, number];
  startIssueNumber: number; // first issue number shown on this wall (1-indexed)
};

const TOTAL_WIDTH = STICKY_GRID_COLS * STICKY_WIDTH + (STICKY_GRID_COLS - 1) * STICKY_GRID_GAP_X;
const TOTAL_HEIGHT = STICKY_GRID_ROWS * STICKY_HEIGHT + (STICKY_GRID_ROWS - 1) * STICKY_GRID_GAP_Y;
export const STICKIES_PER_WALL_COUNT = STICKY_GRID_COLS * STICKY_GRID_ROWS;

/** Local [x, y] offset of the Nth sticky within a wall's grid — shared with the proximity registry in lib/lobbyStickies.ts. */
export function getStickyLocalOffset(indexInWall: number): [number, number] {
  const col = indexInWall % STICKY_GRID_COLS;
  const row = Math.floor(indexInWall / STICKY_GRID_COLS);
  const x = -TOTAL_WIDTH / 2 + col * (STICKY_WIDTH + STICKY_GRID_GAP_X) + STICKY_WIDTH / 2;
  const y = TOTAL_HEIGHT / 2 - row * (STICKY_HEIGHT + STICKY_GRID_GAP_Y) - STICKY_HEIGHT / 2;
  return [x, y];
}

export function StickyWall({ position, rotation, startIssueNumber }: StickyWallProps) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <planeGeometry args={[LOBBY_CORKBOARD_WIDTH, LOBBY_CORKBOARD_HEIGHT]} />
        <meshStandardMaterial color={COLOR_CORKBOARD} />
      </mesh>
      {Array.from({ length: STICKIES_PER_WALL_COUNT }, (_, i) => {
        const [x, y] = getStickyLocalOffset(i);
        const issueNumber = startIssueNumber + i;
        return (
          <Sticky
            key={issueNumber}
            position={[x, y, STICKY_PIN_DEPTH]}
            issueNumber={issueNumber}
            title="Placeholder issue title"
          />
        );
      })}
    </group>
  );
}
