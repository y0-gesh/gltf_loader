"use client";

import React, { useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import ViewerCanvas from "@/components/ViewerCanvas";
import { useModel } from "@/context/ModelContext";
import { useRouter } from "next/navigation";

export default function ViewerPage() {
  const { modelUrl } = useModel();
  const router = useRouter();

  useEffect(() => {
    if (!modelUrl) {
      router.push("/");
    }
  }, [modelUrl, router]);

  if (!modelUrl) return null;

  return (
    <div className="flex h-screen w-full relative overflow-hidden">
      <Sidebar />
      <div className="flex-1 h-full pl-80">
        <ViewerCanvas />
      </div>

      {/* Decorative Overlay */}
      <div className="absolute top-8 right-8 z-10 flex gap-4">
        <div className="glass-panel px-4 py-2 flex items-center gap-2 text-xs font-bold text-zinc-400">
             <span className="w-2 h-2 rounded-full bg-green-500" />
             Live Renderer
        </div>
      </div>
    </div>
  );
}
