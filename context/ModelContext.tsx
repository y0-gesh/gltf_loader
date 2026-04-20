"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";

export type EnvironmentPreset = 
  | "apartment" 
  | "city" 
  | "dawn" 
  | "forest" 
  | "night" 
  | "park" 
  | "studio" 
  | "sunset" 
  | "warehouse"
  | "lobby";

interface ModelContextType {
  modelUrl: string | null;
  setModel: (file: File | string) => void;
  environment: EnvironmentPreset;
  setEnvironment: (env: EnvironmentPreset) => void;
  intensity: number;
  setIntensity: (val: number) => void;
  autoRotate: boolean;
  setAutoRotate: (val: boolean) => void;
}

const ModelContext = createContext<ModelContextType | undefined>(undefined);

export const ModelProvider = ({ children }: { children: ReactNode }) => {
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  const [environment, setEnvironment] = useState<EnvironmentPreset>("city");
  const [intensity, setIntensity] = useState(1);
  const [autoRotate, setAutoRotate] = useState(false);
  const router = useRouter();

  const setModel = (input: File | string) => {
    if (typeof input === "string") {
      setModelUrl(input);
    } else {
      const url = URL.createObjectURL(input);
      setModelUrl(url);
    }
    router.push("/viewer");
  };

  return (
    <ModelContext.Provider
      value={{
        modelUrl,
        setModel,
        environment,
        setEnvironment,
        intensity,
        setIntensity,
        autoRotate,
        setAutoRotate,
      }}
    >
      {children}
    </ModelContext.Provider>
  );
};

export const useModel = () => {
  const context = useContext(ModelContext);
  if (!context) {
    throw new Error("useModel must be used within a ModelProvider");
  }
  return context;
};
