"use client";
import GLTFModel from "@/components/GLTFModel";
import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";

const page = () => {
  return (
      <div className="w-full h-full absolute">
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
  )
}

export default page