import { CORKBOARD_WIDTH, CORKBOARD_HEIGHT, COLOR_CORKBOARD } from '../../config/constants';

export type CorkboardProps = {
  position: [number, number, number];
  rotation: [number, number, number];
};

export function Corkboard({ position, rotation }: CorkboardProps) {
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[CORKBOARD_WIDTH, CORKBOARD_HEIGHT]} />
      <meshStandardMaterial color={COLOR_CORKBOARD} />
    </mesh>
  );
}
