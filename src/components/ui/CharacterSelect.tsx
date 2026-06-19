import { useCharacterStore } from '../../stores/useCharacterStore';
import { CHARACTER_OPTIONS } from '../../lib/characters';

export function CharacterSelect() {
  const isSelectorOpen = useCharacterStore((s) => s.isSelectorOpen);
  const hasChosenBefore = useCharacterStore((s) => s.hasChosenBefore);
  const playerCharacter = useCharacterStore((s) => s.playerCharacter);
  const setPlayerCharacter = useCharacterStore((s) => s.setPlayerCharacter);
  const closeSelector = useCharacterStore((s) => s.closeSelector);

  const isOpen = isSelectorOpen || !hasChosenBefore;
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-80 rounded-lg border border-zinc-700 bg-zinc-900 p-4 text-white">
        <p className="mb-2 text-sm text-zinc-400">Choose your character</p>
        <div className="grid grid-cols-2 gap-1">
          {CHARACTER_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setPlayerCharacter(option.id)}
              className={`rounded px-3 py-1.5 text-left hover:bg-zinc-700 ${
                option.id === playerCharacter ? 'bg-zinc-700' : ''
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        {hasChosenBefore && (
          <button
            type="button"
            onClick={closeSelector}
            className="mt-3 w-full rounded px-3 py-1.5 text-left text-zinc-400 hover:bg-zinc-700"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
