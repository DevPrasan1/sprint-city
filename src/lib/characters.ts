export type CharacterId =
  | 'Worker'
  | 'Suit'
  | 'Casual_2'
  | 'Farmer'
  | 'Adventurer'
  | 'Punk'
  | 'King'
  | 'Beach'
  | 'Swat'
  | 'Spacesuit'
  | 'Casual_Hoodie';

export type CharacterOption = {
  id: CharacterId;
  label: string;
  modelPath: string;
};

export const CHARACTER_OPTIONS: CharacterOption[] = [
  { id: 'Worker', label: 'Worker', modelPath: '/models/characters/Worker.gltf' },
  { id: 'Suit', label: 'Suit', modelPath: '/models/characters/Suit.gltf' },
  { id: 'Casual_2', label: 'Casual', modelPath: '/models/characters/Casual_2.gltf' },
  { id: 'Farmer', label: 'Farmer', modelPath: '/models/characters/Farmer.gltf' },
  { id: 'Adventurer', label: 'Adventurer', modelPath: '/models/characters/Adventurer.gltf' },
  { id: 'Punk', label: 'Punk', modelPath: '/models/characters/Punk.gltf' },
  { id: 'King', label: 'King', modelPath: '/models/characters/King.gltf' },
  { id: 'Beach', label: 'Beach', modelPath: '/models/characters/Beach.gltf' },
  { id: 'Swat', label: 'Swat', modelPath: '/models/characters/Swat.gltf' },
  { id: 'Spacesuit', label: 'Spacesuit', modelPath: '/models/characters/Spacesuit.gltf' },
  { id: 'Casual_Hoodie', label: 'Hoodie', modelPath: '/models/characters/Casual_Hoodie.gltf' },
];

export const DEFAULT_PLAYER_CHARACTER: CharacterId = 'Worker';

// Fixed, non-selectable variants for NPC slots: [seated-at-desk, patrol-1, patrol-2]
export const NPC_CHARACTER_VARIANTS: CharacterId[] = ['Suit', 'Casual_2', 'Farmer'];

export function getCharacterModelPath(id: CharacterId): string {
  const found = CHARACTER_OPTIONS.find((option) => option.id === id);
  return found ? found.modelPath : CHARACTER_OPTIONS[0].modelPath;
}
