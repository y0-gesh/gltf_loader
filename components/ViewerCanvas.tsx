"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Stage, useGLTF, Center } from "@react-three/drei";
import { useModel } from "@/context/ModelContext";

const Model = ({ url }: { url: string }) => {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
};

const ViewerCanvas = () => {
  const { modelUrl, environment, intensity, autoRotate } = useModel();

  if (!modelUrl) return null;

  return (
    <div className="w-full h-screen bg-[#050505]">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [5, 5, 5], fov: 45 }}>
        <Suspense fallback={null}>
          <Stage environment={environment as any} intensity={intensity} contactShadow={{ opacity: 0.7, blur: 2 }} adjustCamera={true}>
            <Center>
              <Model url={modelUrl} />
            </Center>
          </Stage>
          <OrbitControls 
            makeDefault 
            autoRotate={autoRotate} 
            autoRotateSpeed={1}
            enableDamping={true}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ViewerCanvas;
