import { useGameStore } from '../../stores/useGameStore';
import { useCharacterStore } from '../../stores/useCharacterStore';
import { PHASE_1_FLOOR_NAMES } from '../../config/constants';

export function HUD() {
  const currentFloor = useGameStore((s) => s.currentFloor);
  const playerPosition = useGameStore((s) => s.playerPosition);
  const openSelector = useCharacterStore((s) => s.openSelector);

  const floorLabel = currentFloor === 0 ? 'Lobby' : PHASE_1_FLOOR_NAMES[currentFloor];

  return (
    <div className="pointer-events-none fixed top-2 left-2 flex flex-col gap-1 text-sm text-white">
      <div className="pointer-events-auto flex items-center gap-2 rounded bg-black/60 px-2 py-1">
        <span>Sprint City — Phase 1</span>
        <button
          type="button"
          onClick={openSelector}
          className="pointer-events-auto rounded bg-zinc-700 px-2 py-0.5 text-xs hover:bg-zinc-600"
        >
          Change character
        </button>
      </div>
      <div className="rounded bg-black/60 px-2 py-1">Floor: {floorLabel}</div>
      {playerPosition && (
        <div className="rounded bg-black/60 px-2 py-1">
          Pos: {playerPosition.x.toFixed(1)}, {playerPosition.y.toFixed(1)}, {playerPosition.z.toFixed(1)}
        </div>
      )}
    </div>
  );
}
