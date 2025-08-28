// components/Scene.tsx
'use client';

import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stats, Environment } from '@react-three/drei';
import GLTFModel from './GLTFModel';

import duck from '@/public/models/Duck.glb';

interface SceneProps {
  modelPath?: string;
}

const Scene: React.FC<SceneProps> = ({ modelPath }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modelExists, setModelExists] = useState(false);

  useEffect(() => {
    const checkModel = async () => {
      const exists = await duck;
      setModelExists(exists);
      if (!exists) {
        setError(`Model not found`);
        setLoading(false);
      }
    };
    
    checkModel();
  }, []);

  const handleLoad = () => {
    setLoading(false);
    setError(null);
  };

  const handleError = (error: Error) => {
    setLoading(false);
    setError(`Failed to load model: ${error.message}`);
    console.error('Error loading model:', error);
  };

  return (
    <div className="relative w-full h-96 md:h-[500px] bg-gray-100 rounded-lg">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 bg-opacity-80 z-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-700">
              {modelExists ? 'Loading model...' : 'Checking model...'}
            </p>
          </div>
        </div>
      )}
      
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-red-100 bg-opacity-80 z-10">
          <div className="text-center text-red-600">
            <p className="font-semibold">Error</p>
            <p className="text-sm">{error}</p>
            <p className="text-xs mt-2">Showing fallback model</p>
          </div>
        </div>
      )}

      <Canvas
        camera={{ position: [5, 5, 5], fov: 75 }}
        style={{ background: '#f8fafc' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          
          <GLTFModel
            modelPath={modelPath}
            scale={1}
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
          <Stats />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Scene;