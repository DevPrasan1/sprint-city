import { useGameStore } from '../../stores/useGameStore';
import { PHASE_1_FLOOR_COUNT, PHASE_1_FLOOR_NAMES } from '../../config/constants';

export function ElevatorPanel() {
  const elevatorPanelOpenFloor = useGameStore((s) => s.elevatorPanelOpenFloor);
  const requestTeleport = useGameStore((s) => s.requestTeleport);
  const closeElevatorPanel = useGameStore((s) => s.closeElevatorPanel);

  if (elevatorPanelOpenFloor === null) return null;

  const floors = Array.from({ length: PHASE_1_FLOOR_COUNT }, (_, i) => i);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-56 rounded-lg border border-zinc-700 bg-zinc-900 p-4 text-white">
        <p className="mb-2 text-sm text-zinc-400">Select a floor</p>
        <div className="flex flex-col gap-1">
          {floors.map((floor) => (
            <button
              key={floor}
              type="button"
              disabled={floor === elevatorPanelOpenFloor}
              onClick={() => requestTeleport(floor)}
              className="rounded px-3 py-1.5 text-left hover:bg-zinc-700 disabled:opacity-40 disabled:hover:bg-transparent"
            >
              Floor {floor} — {PHASE_1_FLOOR_NAMES[floor]}
            </button>
          ))}
          <button
            type="button"
            onClick={() => closeElevatorPanel(elevatorPanelOpenFloor)}
            className="mt-2 rounded px-3 py-1.5 text-left text-zinc-400 hover:bg-zinc-700"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
