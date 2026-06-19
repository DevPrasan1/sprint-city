import { useGameStore } from '../../stores/useGameStore';
import { FADE_DURATION_MS } from '../../config/constants';

export function FadeOverlay() {
  const isFading = useGameStore((s) => s.isFading);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-40 bg-black transition-opacity ${
        isFading ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ transitionDuration: `${FADE_DURATION_MS}ms` }}
    />
  );
}
