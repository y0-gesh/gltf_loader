"use client";

import React from "react";
import Uploader from "@/components/Uploader";
import { useModel } from "@/context/ModelContext";
import Image from "next/image";

export default function Home() {
  const { setModel } = useModel();

  const featuredModels = [
    { name: "Rubber Duck", path: "/models/Duck.glb", image: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Duck/screenshot/screenshot.png" },
    { name: "Avatar", path: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb", image: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/screenshot/screenshot.png" },
    { name: "Sci-Fi Box", path: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Box/glTF-Binary/Box.glb", image: "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Box/screenshot/screenshot.png" },
    { name: "Car", path: "/models/bmw.glb", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmJ0Epc2KUmfMfguc5LbKYA-RQe9UZHI5lTg&s" },
  ];

  return (
    <main className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="hero-gradient" />
      
      {/* Navbar */}
      <nav className="p-8 flex justify-between items-center relative z-10">
        <h2 className="text-2xl font-bold tracking-tight">Aura<span className="text-indigo-500">3D</span></h2>
        <div className="flex gap-8 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">Features</a>
          <a href="#" className="hover:text-white transition-colors">Showcase</a>
          <a href="#" className="hover:text-white transition-colors">Support</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-32 px-8 flex flex-col items-center text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-indigo-400 mb-8 animate-float">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          Powered by Three.js
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 gradient-text">
          Visualize Your <br /> 3D Models Instantly.
        </h1>
        <p className="max-w-2xl text-xl text-zinc-400 mb-12">
          Drop your .glb files and explore them with high-fidelity lighting, studio environments, and cinematic controls.
        </p>

        <Uploader />
      </section>

      {/* Featured Models */}
      <section className="flex flex-col justify-center px-8 pb-32 relative z-10 max-w w-full mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Try one of these</h2>
            <p className="text-zinc-500">Select a sample model to explore the viewer capabilities.</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-8 ">
          {featuredModels.map((model) => (
            <div 
              key={model.name}
              onClick={() => setModel(model.path)}
              className="group glass-panel p-4 cursor-pointer max-w-100 w-full hover:border-indigo-500/50 transition-all hover:-translate-y-2"
            >
              <div className="aspect-video rounded-xl bg-zinc-900 overflow-hidden mb-4 border border-white/5 relative">
                <Image 
                  src={model.image} 
                  alt={model.name}
                  width={500}
                  height={500}
                  // fill
                  className="object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-sm font-bold">{model.name}</p>
                </div>
              </div>
              <button className="w-full py-3 rounded-lg bg-white/5 group-hover:bg-indigo-600 text-xs font-bold transition-all">
                View Model
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="p-12 border-t border-white/5 flex justify-between items-center text-zinc-600 text-xs font-medium">
        <p>© 2026 Aura3D Viewer. Built with Passion.</p>
        <div className="flex gap-8">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Github</a>
        </div>
      </footer>
    </main>
  );
}
