"use client";
import React, { useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import useIsMobile from "@/hooks/useIsMobile";

interface Arc {
  order: number;
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  arcAlt: number;
  color: string;
}

const World = dynamic(() => import("@/components/ui/globe").then((m) => m.World), {
  ssr: false,
  loading: () => <p className="text-xs font-mono text-center opacity-70">Loading...</p>,
});

export function GlobeDemo() {
  const isMobile = useIsMobile();
  const colors = ["#06b6d4", "#3b82f6", "#6366f1"];

  const globeConfig = useMemo(
    () => ({
      pointSize: 4,
      globeColor: "#062056",
      showAtmosphere: true,
      atmosphereColor: "#062056",
      atmosphereAltitude: 0.25,
      emissive: "#062056",
      emissiveIntensity: 0.2,
      shininess: 3,
      polygonColor: "rgba(255,255,255,0.7)",
      ambientLight: "#38bdf8",
      directionalLeftLight: "#ffffff",
      directionalTopLight: "#ffffff",
      pointLight: "#ffffff",
      arcTime: 1500,
      arcLength: 0.8,
      rings: 3,
      maxRings: 4,
      initialPosition: { lat: 22.3193, lng: 220.1694 },
      autoRotate: true,
      autoRotateSpeed: 0.5,
      cameraZ: isMobile ? 600 : 400,
    }),
    [isMobile]
  );

  // Define start and end coordinates for arcs
  const arcCoordinates = useMemo(
    () => [
      { startLat: -19.88, startLng: -43.95, endLat: -22.90, endLng: -43.17 },
      { startLat: 28.61, startLng: 77.20, endLat: 3.13, endLng: 101.68 },
      { startLat: -19.88, startLng: -43.95, endLat: -1.30, endLng: 36.85 },
      { startLat: 1.35, startLng: 103.81, endLat: 35.67, endLng: 139.65 },
      { startLat: 51.50, startLng: -0.12, endLat: 3.13, endLng: 101.68 },
      { startLat: -15.78, startLng: -47.90, endLat: 36.16, endLng: -115.11 },
      { startLat: -33.86, startLng: 151.20, endLat: 22.31, endLng: 114.16 },
      { startLat: 21.30, startLng: -157.85, endLat: 40.71, endLng: -74.00 },
      { startLat: -6.20, startLng: 106.84, endLat: 51.50, endLng: -0.12 },
      { startLat: 11.98, startLng: 8.57, endLat: -15.59, endLng: -56.05 },
      { startLat: -34.60, startLng: -58.38, endLat: 22.31, endLng: 114.16 },
      { startLat: 51.50, startLng: -0.12, endLat: 48.85, endLng: -2.35 },
      { startLat: 14.59, startLng: 120.98, endLat: 51.50, endLng: -0.12 },
      { startLat: 1.35, startLng: 103.81, endLat: -33.86, endLng: 151.20 },
      { startLat: 34.05, startLng: -118.24, endLat: 48.85, endLng: -2.35 },
      { startLat: -15.43, startLng: 28.31, endLat: 1.09, endLng: -63.34 },
      { startLat: 37.56, startLng: 126.97, endLat: 35.67, endLng: 139.65 },
      { startLat: 22.31, startLng: 114.16, endLat: 51.50, endLng: -0.12 },
      { startLat: -19.88, startLng: -43.95, endLat: -15.59, endLng: -56.05 },
      { startLat: 48.85, startLng: -2.35, endLat: 52.52, endLng: 13.40 },
      { startLat: 52.52, startLng: 13.40, endLat: 34.05, endLng: -118.24 },
      { startLat: -8.83, startLng: 13.26, endLat: -33.93, endLng: 18.43 },
      { startLat: 49.28, startLng: -123.12, endLat: 52.36, endLng: 4.90 },
      { startLat: 1.35, startLng: 103.81, endLat: 40.71, endLng: -74.00 },
      { startLat: 51.50, startLng: -0.12, endLat: 34.05, endLng: -118.24 },
      { startLat: 22.31, startLng: 114.16, endLat: -22.90, endLng: -43.17 },
      { startLat: 1.35, startLng: 103.81, endLat: -34.60, endLng: -58.38 },
      { startLat: -22.90, startLng: -43.17, endLat: 28.61, endLng: 77.20 },
      { startLat: 34.05, startLng: -118.24, endLat: 31.23, endLng: 121.47 },
      { startLat: -6.20, startLng: 106.84, endLat: 52.36, endLng: 4.90 },
      { startLat: 41.90, startLng: 12.49, endLat: 34.05, endLng: -118.24 },
      { startLat: -6.20, startLng: 106.84, endLat: 31.23, endLng: 121.47 },
      { startLat: 22.31, startLng: 114.16, endLat: 1.35, endLng: 103.81 },
      { startLat: 34.05, startLng: -118.24, endLat: 37.77, endLng: -122.41 },
      { startLat: 35.67, startLng: 139.65, endLat: 22.31, endLng: 114.16 },
      { startLat: 22.31, startLng: 114.16, endLat: 34.05, endLng: -118.24 },
      { startLat: 52.52, startLng: 13.40, endLat: 22.31, endLng: 114.16 },
      { startLat: 11.98, startLng: 8.57, endLat: 35.67, endLng: 139.65 },
      { startLat: -22.90, startLng: -43.17, endLat: -34.60, endLng: -58.38 },
      { startLat: -33.93, startLng: 18.43, endLat: 21.39, endLng: 39.88 },
    ],
    []
  );

  // Generate arcs dynamically with useCallback to ensure stable reference
  const generateArcs = useCallback(() => {
    if (typeof window === 'undefined') return [];
    
    const stored = localStorage.getItem("sampleArcs");
    if (stored) return JSON.parse(stored);

    const arcs: Arc[] = arcCoordinates.map((coords, index) => ({
      order: Math.floor(index / 4) + 1,
      ...coords,
      arcAlt: parseFloat((Math.random() * 0.6 + 0.1).toFixed(2)),
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    localStorage.setItem("sampleArcs", JSON.stringify(arcs));
    return arcs;
  }, [arcCoordinates, colors]);

  const cachedSampleArcs = useMemo(() => generateArcs(), [generateArcs]);

  return (
    <div className="z-10 h-full w-full">
      <World data={cachedSampleArcs} globeConfig={globeConfig} />
    </div>
  );
}