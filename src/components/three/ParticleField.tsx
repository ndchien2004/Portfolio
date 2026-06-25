"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * A structured lattice of points displaced on the GPU by a wave + a ripple
 * that chases the cursor. All motion happens in the vertex shader, so the CPU
 * cost is effectively constant regardless of point count.
 */
const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uSize;
  varying float vElevation;

  void main() {
    vec3 pos = position;

    // Ambient rolling wave across the field.
    float wave =
      sin(pos.x * 0.55 + uTime * 0.55) * 0.34 +
      cos(pos.y * 0.45 + uTime * 0.45) * 0.34;

    // Ripple radiating from the cursor position.
    float d = distance(pos.xy, uMouse);
    float ripple = sin(d * 2.2 - uTime * 2.4) * exp(-d * 0.55) * 0.9;

    pos.z += wave + ripple;
    vElevation = pos.z;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (1.0 / -mv.z);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vElevation;

  void main() {
    // Soft round point.
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float alpha = smoothstep(0.5, 0.05, dist);

    vec3 color = mix(uColorA, uColorB, clamp(vElevation * 0.5 + 0.5, 0.0, 1.0));
    gl_FragColor = vec4(color, alpha * 0.7);
  }
`;

type ParticleFieldProps = {
  /** Points per axis. Lower this on small/low-power devices. */
  resolution?: number;
};

export function ParticleField({ resolution = 110 }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  // Smoothed mouse target in plane space.
  const mouse = useRef(new THREE.Vector2(0, 0));
  const target = useRef(new THREE.Vector2(0, 0));

  const width = 26;
  const height = 16;

  const geometry = useMemo(() => {
    const cols = resolution;
    const rows = Math.round(resolution * (height / width));
    const positions = new Float32Array(cols * rows * 3);
    let i = 0;
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        positions[i++] = (x / (cols - 1) - 0.5) * width;
        positions[i++] = (y / (rows - 1) - 0.5) * height;
        positions[i++] = 0;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [resolution]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        // Normal blending so the dots stay visible on a light background
        // (additive blending would wash out to white).
        blending: THREE.NormalBlending,
        uniforms: {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uSize: { value: 32 },
          uColorA: { value: new THREE.Color("#f97316") },
          uColorB: { value: new THREE.Color("#fbbf24") },
        },
      }),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    material.uniforms.uTime.value = t;

    // Map pointer (-1..1) to plane extents, then ease toward it.
    target.current.set(
      (state.pointer.x * width) / 2,
      (state.pointer.y * height) / 2
    );
    mouse.current.lerp(target.current, Math.min(1, delta * 2.5));
    material.uniforms.uMouse.value.copy(mouse.current);

    // Subtle parallax tilt of the whole field toward the cursor.
    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -0.9 + state.pointer.y * 0.06,
        Math.min(1, delta * 2)
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        state.pointer.x * 0.04,
        Math.min(1, delta * 2)
      );
    }
  });

  // Scale gently with viewport so the field always fills the frame.
  const scale = Math.max(1, viewport.width / 12);

  return (
    <group ref={groupRef} rotation={[-0.9, 0, 0]} position={[0, -0.5, 0]} scale={scale}>
      <points ref={pointsRef} geometry={geometry} material={material} />
    </group>
  );
}
