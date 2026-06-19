import { RigidBody } from '@react-three/rapier';
import {
  WALL_HEIGHT,
  STAIRWELL_SIZE,
  STAIRWELL_OFFSET_X,
  STAIRWELL_OFFSET_Z,
  STAIR_STEP_COUNT,
  STAIR_STEP_DEPTH,
} from '../../config/constants';

export type StairsProps = {
  baseY: number; // y of the floor surface this staircase rises from
};

const STEP_HEIGHT = WALL_HEIGHT / STAIR_STEP_COUNT;
const RUN_START_X = STAIRWELL_OFFSET_X - (STAIR_STEP_COUNT * STAIR_STEP_DEPTH) / 2;

export function Stairs({ baseY }: StairsProps) {
  return (
    <>
      {Array.from({ length: STAIR_STEP_COUNT }, (_, i) => {
        const stepX = RUN_START_X + i * STAIR_STEP_DEPTH + STAIR_STEP_DEPTH / 2;
        const stepY = baseY + i * STEP_HEIGHT + STEP_HEIGHT / 2;
        return (
          <RigidBody key={i} type="fixed" colliders="cuboid">
            <mesh position={[stepX, stepY, STAIRWELL_OFFSET_Z]} receiveShadow>
              <boxGeometry args={[STAIR_STEP_DEPTH, STEP_HEIGHT, STAIRWELL_SIZE]} />
              <meshStandardMaterial color="#a0a0a0" />
            </mesh>
          </RigidBody>
        );
      })}
    </>
  );
}
