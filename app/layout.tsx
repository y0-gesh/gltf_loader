import type { Metadata } from "next";
import "./globals.css";
import { ModelProvider } from "@/context/ModelContext";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Aura3D - Premium Model Viewer",
  description: "Experience your 3D models in high-fidelity with advanced lighting and environment controls.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable)}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Outfit:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={`min-h-screen antialiased`}>
        <ModelProvider>
          {children}
        </ModelProvider>
      </body>
    </html>
  );
}
