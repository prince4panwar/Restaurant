"use client";

import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";

export default function Scene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 6]} intensity={2.6} color="#ffd9b8" />
      <pointLight position={[-5, -2, 2]} intensity={40} distance={16} color="#f97316" />

      <Float speed={1.5} rotationIntensity={0.9} floatIntensity={1.4}>
        <mesh rotation={[0.55, 0.2, 0.1]}>
          <torusKnotGeometry args={[1.02, 0.3, 160, 24]} />
          <meshStandardMaterial
            color="#fb923c"
            roughness={0.3}
            metalness={0.45}
            emissive="#7c2d12"
            emissiveIntensity={0.55}
          />
        </mesh>
      </Float>

      <Float speed={2.4} rotationIntensity={1.4} floatIntensity={2.2}>
        <mesh position={[1.75, 1.5, -1.2]}>
          <icosahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial color="#fed7aa" emissive="#f97316" emissiveIntensity={1.4} />
        </mesh>
      </Float>

      <Float speed={3} rotationIntensity={2} floatIntensity={2.4}>
        <mesh position={[-1.9, -1.35, -0.6]}>
          <sphereGeometry args={[0.16, 24, 24]} />
          <meshStandardMaterial color="#fdba74" emissive="#f59e0b" emissiveIntensity={1.1} />
        </mesh>
      </Float>

      <mesh rotation={[Math.PI / 2.15, 0, 0.25]}>
        <torusGeometry args={[2.15, 0.008, 8, 128]} />
        <meshBasicMaterial color="#f97316" transparent opacity={0.4} />
      </mesh>
    </Canvas>
  );
}
