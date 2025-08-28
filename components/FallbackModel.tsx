// components/FallbackModel.tsx
'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

interface FallbackModelProps {
  scale?: number;
  position?: [number, number, number];
}

const FallbackModel: React.FC<FallbackModelProps> = ({
  scale = 1,
  position = [0, 0, 0],
}) => {
  const meshRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} scale={scale} position={position}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
};

export default FallbackModel;