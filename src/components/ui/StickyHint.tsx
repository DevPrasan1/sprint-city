import { useEffect } from 'react';
import { useNearbySticky } from '../../hooks/useNearby';
import { useGameStore } from '../../stores/useGameStore';
import { TELEPORT_E_KEY } from '../../config/constants';

export function StickyHint() {
  const nearbySticky = useNearbySticky();
  const requestTeleport = useGameStore((s) => s.requestTeleport);
  const isFading = useGameStore((s) => s.isFading);
  const elevatorPanelOpenFloor = useGameStore((s) => s.elevatorPanelOpenFloor);

  useEffect(() => {
    if (!nearbySticky || isFading || elevatorPanelOpenFloor !== null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.code === TELEPORT_E_KEY) {
        requestTeleport(nearbySticky!.floor);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nearbySticky, isFading, elevatorPanelOpenFloor, requestTeleport]);

  if (!nearbySticky || isFading || elevatorPanelOpenFloor !== null) return null;

  return (
    <div className="pointer-events-none fixed bottom-24 left-1/2 -translate-x-1/2 rounded bg-black/70 px-3 py-1.5 text-sm text-white">
      Press E to enter — Issue #{nearbySticky.issueNumber}
    </div>
  );
}
