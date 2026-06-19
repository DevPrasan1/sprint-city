import { Text } from '@react-three/drei';
import { STICKY_WIDTH, STICKY_HEIGHT, COLOR_OPEN_STICKY } from '../../config/constants';

export type StickyProps = {
  position: [number, number, number];
  issueNumber: number;
  title: string;
  color?: string;
};

export function Sticky({ position, issueNumber, title, color = COLOR_OPEN_STICKY }: StickyProps) {
  return (
    <group position={position}>
      <mesh>
        <planeGeometry args={[STICKY_WIDTH, STICKY_HEIGHT]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <Text
        position={[0, 0, 0.01]}
        fontSize={0.13}
        maxWidth={STICKY_WIDTH * 0.85}
        color="black"
        anchorX="center"
        anchorY="middle"
        textAlign="center"
      >
        {`#${issueNumber}\n${title}`}
      </Text>
    </group>
  );
}
