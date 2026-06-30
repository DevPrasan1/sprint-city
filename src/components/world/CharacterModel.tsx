import { useEffect, useMemo, useRef } from 'react';
import { useAnimations, useGLTF } from '@react-three/drei';
import { SkeletonUtils } from 'three-stdlib';
import type { Group } from 'three';
import { getCharacterModelPath, type CharacterId } from '../../lib/characters';
import { CHARACTER_MODEL_SCALE } from '../../config/constants';

export type CharacterClipName = 'Idle' | 'Walk' | 'Run';

export type CharacterModelProps = {
  characterId: CharacterId;
  yOffset: number;
  clip?: CharacterClipName;
};

export function CharacterModel({ characterId, yOffset, clip = 'Idle' }: CharacterModelProps) {
  const { scene, animations } = useGLTF(getCharacterModelPath(characterId));
  const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const groupRef = useRef<Group>(null);
  const { actions } = useAnimations(animations, groupRef);

  useEffect(() => {
    const action = actions[clip] ?? actions.Idle;
    action?.reset().fadeIn(0.2).play();
    return () => {
      action?.fadeOut(0.2);
    };
  }, [actions, clip]);

  return (
    <group ref={groupRef}>
      <primitive
        object={cloned}
        position={[0, yOffset, 0]}
        scale={CHARACTER_MODEL_SCALE}
        castShadow
      />
    </group>
  );
}

useGLTF.preload(getCharacterModelPath('Worker'));
