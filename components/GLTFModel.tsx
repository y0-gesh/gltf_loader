// components/GLTFModel.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { GLTFLoader, type GLTF } from "three-stdlib";
import * as THREE from "three";
import FallbackModel from "./FallbackModel";

interface GLTFModelProps {
  modelPath: string;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  onLoad?: () => void;
  onError?: (error: Error) => void;
}

const GLTFModel: React.FC<GLTFModelProps> = ({
  modelPath,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  onLoad,
  onError,
}) => {
  const objectRef = useRef<THREE.Object3D>(null);
  const [gltf, setGltf] = useState<GLTF | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setHasError(false);
    setGltf(null);

    const loader = new GLTFLoader();
    loader.load(
      modelPath,
      (loaded: GLTF) => {
        if (!isMounted) return;
        setGltf(loaded);
        onLoad?.();
        console.log("Model loaded successfully");
      },
      undefined,
      (error: unknown) => {
        if (!isMounted) return;
        setHasError(true);
        onError?.(error as Error);
        console.error("Error loading model:", error);
      }
    );

    return () => {
      isMounted = false;
    };
  }, [modelPath, onLoad, onError]);

  useFrame((state, delta) => {
    if (objectRef.current) {
      objectRef.current.rotation.y += delta * 0.5;
    }
  });

  if (hasError) {
    return <FallbackModel scale={scale} position={position} />;
  }

  if (!gltf) {
    return null;
  }

  return (
    <primitive
      ref={objectRef}
      object={gltf.scene}
      scale={scale}
      position={position}
      rotation={rotation}
    />
  );
};

export default GLTFModel;
