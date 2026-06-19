import { RigidBody, CuboidCollider } from '@react-three/rapier';

const GROUND_SIZE = 200;

export function Ground() {
  return (
    <RigidBody type="fixed" colliders={false}>
      <CuboidCollider args={[GROUND_SIZE / 2, 0.1, GROUND_SIZE / 2]} position={[0, -0.1, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[GROUND_SIZE, GROUND_SIZE]} />
        <meshStandardMaterial color="gray" />
      </mesh>
    </RigidBody>
  );
}
