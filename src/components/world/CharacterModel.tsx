import { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { SkeletonUtils } from 'three-stdlib';
import { getCharacterModelPath, type CharacterId } from '../../lib/characters';
import { CHARACTER_MODEL_SCALE } from '../../config/constants';

export type CharacterModelProps = {
  characterId: CharacterId;
  yOffset: number;
};

export function CharacterModel({ characterId, yOffset }: CharacterModelProps) {
  const { scene } = useGLTF(getCharacterModelPath(characterId));
  const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene]);

  return (
    <primitive
      object={cloned}
      position={[0, yOffset, 0]}
      scale={CHARACTER_MODEL_SCALE}
      castShadow
    />
  );
}

useGLTF.preload(getCharacterModelPath('Worker'));
