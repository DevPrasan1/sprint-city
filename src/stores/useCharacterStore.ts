import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_PLAYER_CHARACTER, type CharacterId } from '../lib/characters';
import { CHARACTER_STORAGE_KEY } from '../config/constants';

type CharacterState = {
  playerCharacter: CharacterId;
  isSelectorOpen: boolean;
  hasChosenBefore: boolean;
  setPlayerCharacter: (id: CharacterId) => void;
  openSelector: () => void;
  closeSelector: () => void;
};

export const useCharacterStore = create<CharacterState>()(
  persist(
    (set) => ({
      playerCharacter: DEFAULT_PLAYER_CHARACTER,
      isSelectorOpen: false,
      hasChosenBefore: false,
      setPlayerCharacter: (id) => set({ playerCharacter: id, hasChosenBefore: true, isSelectorOpen: false }),
      openSelector: () => set({ isSelectorOpen: true }),
      closeSelector: () => set({ isSelectorOpen: false }),
    }),
    {
      name: CHARACTER_STORAGE_KEY,
      partialize: (state) => ({ playerCharacter: state.playerCharacter, hasChosenBefore: state.hasChosenBefore }),
    },
  ),
);
