import { create } from 'zustand';

type Vector3Like = { x: number; y: number; z: number };

type GameState = {
  currentFloor: number;
  elevatorPanelOpenFloor: number | null;
  isFading: boolean;
  pendingTeleportFloor: number | null;
  playerPosition: Vector3Like | null;
  setCurrentFloor: (floor: number) => void;
  openElevatorPanel: (floor: number) => void;
  closeElevatorPanel: (floor: number) => void;
  requestTeleport: (floor: number) => void;
  resolveTeleport: (floor: number) => void;
  endFade: () => void;
  setPlayerPosition: (position: Vector3Like) => void;
};

export const useGameStore = create<GameState>((set) => ({
  currentFloor: 0,
  elevatorPanelOpenFloor: null,
  isFading: false,
  pendingTeleportFloor: null,
  playerPosition: null,
  setCurrentFloor: (floor) => set({ currentFloor: floor }),
  openElevatorPanel: (floor) => set({ elevatorPanelOpenFloor: floor }),
  closeElevatorPanel: (floor) =>
    set((state) => (state.elevatorPanelOpenFloor === floor ? { elevatorPanelOpenFloor: null } : {})),
  requestTeleport: (floor) =>
    set({ pendingTeleportFloor: floor, isFading: true, elevatorPanelOpenFloor: null }),
  resolveTeleport: (floor) => set({ pendingTeleportFloor: null, currentFloor: floor }),
  endFade: () => set({ isFading: false }),
  setPlayerPosition: (position) => set({ playerPosition: position }),
}));
