import { RigidBody } from '@react-three/rapier';
import { DESK_SIZE, COLOR_DESK } from '../../config/constants';

export type DeskProps = {
  position: [number, number, number];
};

export function Desk({ position }: DeskProps) {
  return (
    <RigidBody type="fixed" colliders="cuboid" position={position}>
      <mesh castShadow>
        <boxGeometry args={DESK_SIZE} />
        <meshStandardMaterial color={COLOR_DESK} />
      </mesh>
    </RigidBody>
  );
}
