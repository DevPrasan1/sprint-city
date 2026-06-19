import { useGameStore } from '../stores/useGameStore';
import { getLobbyStickyTargets, type LobbyStickyTarget } from '../lib/lobbyStickies';
import { PROXIMITY_INTERACT_RADIUS } from '../config/constants';

const LOBBY_STICKY_TARGETS = getLobbyStickyTargets();

/** The nearest lobby sticky within interaction range, or null if none / not in the lobby. */
export function useNearbySticky(): LobbyStickyTarget | null {
  const currentFloor = useGameStore((s) => s.currentFloor);
  const playerPosition = useGameStore((s) => s.playerPosition);

  if (currentFloor !== 0 || !playerPosition) return null;

  let nearest: LobbyStickyTarget | null = null;
  let nearestDistance = PROXIMITY_INTERACT_RADIUS;

  for (const target of LOBBY_STICKY_TARGETS) {
    const dx = target.position[0] - playerPosition.x;
    const dy = target.position[1] - playerPosition.y;
    const dz = target.position[2] - playerPosition.z;
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (distance <= nearestDistance) {
      nearest = target;
      nearestDistance = distance;
    }
  }

  return nearest;
}
