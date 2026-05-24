"use client";

import Image from "next/image";
import { useModel } from "@/context/ModelContext";
import Uploader from "@/components/Uploader";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function Home() {
  const { setModel } = useModel();

  const featuredModels = [
    {
      name: "Rubber Duck",
      path: "/models/Duck.glb",
      image:
        "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Duck/screenshot/screenshot.png",
    },
    {
      name: "Avatar",
      path:
        "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb",
      image:
        "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/screenshot/screenshot.png",
    },
    {
      name: "Sci-Fi Box",
      path:
        "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Box/glTF-Binary/Box.glb",
      image:
        "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Box/screenshot/screenshot.png",
    },
    {
      name: "Car",
      path: "/models/bmw.glb",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmJ0Epc2KUmfMfguc5LbKYA-RQe9UZHI5lTg&s",
    },
  ];

  return (
    <main className="min-h-screen flex flex-col ">


      {/* Hero */}
      <section className="container flex flex-col items-center text-center py-24">

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Visualize Your 3D Models Instantly
        </h1>

        <p className="text-muted-foreground max-w-2xl mb-10">
          Upload and explore your .glb files with high-quality rendering,
          lighting environments, and smooth interaction controls.
        </p>

        <Uploader />
      </section>

      {/* Featured Models */}
      <section className="container pb-24">
        <div className="mb-10">
          <h2 className="text-2xl font-semibold">
            Try one of these
          </h2>
          <p className="text-muted-foreground text-sm">
            Select a sample model to test the viewer.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredModels.map((model) => (
            <Card
              key={model.name}
              className="cursor-pointer hover:shadow-md transition"
              onClick={() => setModel(model.path)}
            >
              <CardContent className="p-0">
                <div className="relative aspect-video">
                  <Image
                    src={model.image}
                    alt={model.name}
                    // fill
                    width={500}
                    height={500}
                    className="object-cover rounded-t-lg"
                  />
                </div>
              </CardContent>

              <CardFooter className="flex flex-col items-start gap-3 p-4">
                <p className="font-medium">{model.name}</p>

                <Button
                  variant="secondary"
                  className="w-full"
                >
                  View Model
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="container flex justify-between items-center py-6 text-sm text-muted-foreground">
          <p>© 2026 Aura3D Viewer</p>

          <div className="flex gap-6">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">GitHub</a>
          </div>
        </div>
      </footer>
    </main>
  );
}