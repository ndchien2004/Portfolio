"use client";

import { Canvas } from "@react-three/fiber";
import { ParticleField } from "./ParticleField";
import { useIsTouch } from "@/lib/hooks";

/**
 * The R3F canvas hosting the hero particle field.
 * - DPR is clamped so retina screens don't pay 3× the fill cost.
 * - Antialiasing is off (the additive points are soft anyway).
 * - Point density drops on touch devices to protect mobile frame rates.
 */
export function HeroScene() {
  const isTouch = useIsTouch();

  return (
    <Canvas
      className="h-full w-full"
      dpr={[1, 1.6]}
      resize={{ debounce: { scroll: 50, resize: 0 } }}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      }}
      camera={{ position: [0, 0, 14], fov: 55 }}
      frameloop="always"
    >
      <ParticleField resolution={isTouch ? 64 : 112} />
    </Canvas>
  );
}
