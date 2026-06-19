import { getStickyLocalOffset, STICKIES_PER_WALL_COUNT } from '../components/world/StickyWall';
import {
  LOBBY_ROOM_SIZE,
  WALL_HEIGHT,
  WALL_THICKNESS,
  FLOOR_THICKNESS,
  CORKBOARD_INSET,
  STICKY_PIN_DEPTH,
  STICKIES_PER_LOBBY_PAGE,
  PHASE_1_FLOOR_COUNT,
} from '../config/constants';

export type LobbyStickyTarget = {
  issueNumber: number;
  floor: number;
  position: [number, number, number];
};

const LOBBY_BASE_Y = FLOOR_THICKNESS / 2;
const LOBBY_WALL_CENTER_Y = LOBBY_BASE_Y + WALL_HEIGHT / 2;
const HALF = LOBBY_ROOM_SIZE / 2;
const WALL_OFFSET = WALL_THICKNESS / 2 + CORKBOARD_INSET;

/** Stickies cycle through the non-lobby floors (1..PHASE_1_FLOOR_COUNT-1); floor 0 is the lobby itself. */
function floorForIssueNumber(issueNumber: number): number {
  const contentFloorCount = PHASE_1_FLOOR_COUNT - 1;
  return 1 + ((issueNumber - 1) % contentFloorCount);
}

function northWallWorldPosition(lx: number, ly: number): [number, number, number] {
  return [lx, LOBBY_WALL_CENTER_Y + ly, HALF - WALL_OFFSET + STICKY_PIN_DEPTH];
}

function eastWallWorldPosition(lx: number, ly: number): [number, number, number] {
  return [HALF - WALL_OFFSET - STICKY_PIN_DEPTH, LOBBY_WALL_CENTER_Y + ly, lx];
}

function westWallWorldPosition(lx: number, ly: number): [number, number, number] {
  return [-HALF + WALL_OFFSET + STICKY_PIN_DEPTH, LOBBY_WALL_CENTER_Y + ly, -lx];
}

const WALL_TRANSFORMS = [northWallWorldPosition, eastWallWorldPosition, westWallWorldPosition];

export function getLobbyStickyTargets(): LobbyStickyTarget[] {
  const targets: LobbyStickyTarget[] = [];

  for (let wall = 0; wall < 3; wall++) {
    const transform = WALL_TRANSFORMS[wall];
    for (let i = 0; i < STICKIES_PER_WALL_COUNT; i++) {
      const issueNumber = wall * STICKIES_PER_WALL_COUNT + i + 1;
      if (issueNumber > STICKIES_PER_LOBBY_PAGE) continue;
      const [lx, ly] = getStickyLocalOffset(i);
      targets.push({
        issueNumber,
        floor: floorForIssueNumber(issueNumber),
        position: transform(lx, ly),
      });
    }
  }

  return targets;
}
