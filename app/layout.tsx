import type { Metadata } from "next";
import "./globals.css";
import { ModelProvider } from "@/context/ModelContext";
import { Inter, Outfit } from "next/font/google";
import { Navbar21 } from "@/components/navbar21";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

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
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} min-h-screen antialiased`}>
        <Navbar21 />
        <ModelProvider>
          {children}
        </ModelProvider>
      </body>
    </html>
  );
}
