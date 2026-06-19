import { CORKBOARD_WIDTH, CORKBOARD_HEIGHT, COLOR_CORKBOARD } from '../../config/constants';

export type CorkboardProps = {
  position: [number, number, number];
  rotation: [number, number, number];
  width?: number;
  height?: number;
};

export function Corkboard({ position, rotation, width = CORKBOARD_WIDTH, height = CORKBOARD_HEIGHT }: CorkboardProps) {
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial color={COLOR_CORKBOARD} roughness={0.95} metalness={0} />
    </mesh>
  );
}
