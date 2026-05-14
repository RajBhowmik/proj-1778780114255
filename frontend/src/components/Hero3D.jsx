// Hero3D — iridescent torus knot (Holographic Foil mood)
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Environment } from "@react-three/drei";
import { useRef, Suspense } from "react";

const BRAND = "#1e3a5f";
const ACCENT = "#f59e0b";

function HoloKnot() {
  const ref = useRef();
  useFrame((s) => {
    if (ref.current) {
      ref.current.rotation.x = s.clock.elapsedTime * 0.25;
      ref.current.rotation.y = s.clock.elapsedTime * 0.18;
    }
  });
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[1.4, 0.5, 200, 32, 2, 5]} />
        <meshStandardMaterial
          color={BRAND}
          metalness={1}
          roughness={0.1}
          emissive={ACCENT}
          emissiveIntensity={0.25}
        />
      </mesh>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <section className="aurora-bg noise relative overflow-hidden">
      <h1 className="text-gradient sr-only">Hero 3D</h1>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
        style={{ pointerEvents: "none", width: "100%", height: "100%" }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 5, 5]} intensity={1.5} />
        <pointLight position={[-3, -2, 4]} intensity={0.8} color={ACCENT} />
        <pointLight position={[3, 2, -2]} intensity={0.6} color={BRAND} />
        <Suspense fallback={null}>
          <HoloKnot />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </section>
  );
}