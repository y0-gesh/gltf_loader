"use client";
import GLTFModel from "@/components/GLTFModel";
import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stats, Environment } from "@react-three/drei";

const page = () => {
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState<string | null>(null);
    
      const handleLoad = () => {
        setLoading(false);
        setError(null);
      };
    
      const handleError = (error: Error) => {
        setLoading(false);
        setError(`Failed to load model: ${error.message}`);
        console.error("Error loading model:", error);
      };
    
  return (
    <div className="w-[400px] h-[300px] relative">
      <div className="bg-blue-300 p-4 w-full h-full absolute">
        {/* <Scene modelPath="/models/Duck.glb" /> */}
        <Canvas
          camera={{ position: [5, 3, 5], fov: 75 }}
          style={{ background: "#f8fafc" }}
        >
          {/* <Suspense fallback={null}> */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />

            <GLTFModel
              modelPath="/models/2018_bmw_m8_gte.glb"
              scale={2}
              position={[0, 0, 0]}
              onLoad={handleLoad}
              onError={handleError}
            />

            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
            />

            <Environment preset="sunset" />
            {/* <Stats /> */}
          {/* </Suspense> */}
        </Canvas>
      </div>
      </div>
  )
}

export default page