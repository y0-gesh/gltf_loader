"use client";

import React from "react";
import { useModel, type EnvironmentPreset } from "@/context/ModelContext";
import Link from "next/link";

const Sidebar = () => {
  const { environment, setEnvironment, intensity, setIntensity, autoRotate, setAutoRotate } = useModel();

  const environments: EnvironmentPreset[] = [
    "city", "sunset", "studio", "warehouse", "park", "night", "apartment", "lobby"
  ];

  return (
    <div className="w-80 h-screen glass-panel rounded-none border-y-0 border-l-0 p-8 flex flex-col gap-10 absolute left-0 top-0 z-10">
      <div>
        <Link href="/" className="inline-flex items-center gap-2 mb-8 group">
          <svg viewBox="0 0 24 24" className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          <span className="text-sm font-semibold">Back to Home</span>
        </Link>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Aura<span className="text-indigo-500">3D</span></h1>
        <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Control Panel</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <label className="text-sm font-medium text-zinc-300">Environment</label>
          <div className="grid grid-cols-2 gap-2">
            {environments.map((env) => (
              <button
                key={env}
                onClick={() => setEnvironment(env)}
                className={`py-2 px-3 text-xs rounded-lg border transition-all ${
                  environment === env 
                    ? "bg-indigo-600 border-indigo-400 text-white" 
                    : "bg-white/5 border-white/10 text-zinc-400 hover:bg-white/10"
                }`}
              >
                {env.charAt(0).toUpperCase() + env.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-zinc-300">Intensity</label>
            <span className="text-xs text-zinc-500">{intensity.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min="0"
            max="3"
            step="0.1"
            value={intensity}
            onChange={(e) => setIntensity(parseFloat(e.target.value))}
            className="w-full accent-indigo-500"
          />
        </div>

        <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
          <div className="space-y-0.5">
            <label className="text-sm font-medium">Auto Rotate</label>
            <p className="text-xs text-zinc-500">Spin model automatically</p>
          </div>
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`w-12 h-6 rounded-full relative transition-colors ${autoRotate ? "bg-indigo-600" : "bg-zinc-700"}`}
          >
            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${autoRotate ? "left-7" : "left-1"}`} />
          </button>
        </div>
      </div>

      <div className="mt-auto">
        <button 
          onClick={() => window.print()} 
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-sm transition-all shadow-lg shadow-indigo-500/20"
        >
          Export Screenshot
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
