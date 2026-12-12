
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";

function InfinityModel() {
  const groupRef = useRef(null);

  const curve = new THREE.CatmullRomCurve3(
    Array.from({ length: 401 }, (_, i) => {
      const t = (i / 400) * Math.PI * 2;
      const d = 1 + Math.sin(t) ** 2;

      return new THREE.Vector3(
        (1.5 * Math.cos(t)) / d,
        (1.5 * Math.sin(t) * Math.cos(t)) / d,
        0.12 * Math.sin(2 * t)
      );
    }),
    true,
    "centripetal"
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    groupRef.current.rotation.y += delta * 0.12;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      state.pointer.y * 0.12,
      0.04
    );
  });

  return (
    <Float speed={1.2} floatIntensity={0.2} rotationIntensity={0.08}>
      <group ref={groupRef} scale={1.8}>
        <mesh>
          <tubeGeometry args={[curve, 400, 0.14, 24, true]} />
          <meshPhysicalMaterial
            color="#C5A46D"
            metalness={0.82}
            roughness={0.17}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.8}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function InfinityLoop() {
  return (
    <div className="infinity-canvas">
      <Canvas
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 5, 5]} intensity={2.5} />
        <pointLight position={[-4, 2, 3]} intensity={2} color="#F3E9D8" />
        <pointLight position={[3, -2, 2]} intensity={1.5} />

        <InfinityModel />

        <ContactShadows
          position={[0, -1.8, 0]}
          opacity={0.22}
          blur={2.5}
          scale={6}
        />

        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
