"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";

const SCREEN_W = 3.0;
const SCREEN_H = 1.85;

function ScreenUI() {
  return (
    <group position={[0, -0.06, 0.065]}>
      {/* screen surface */}
      <mesh>
        <planeGeometry args={[SCREEN_W - 0.12, SCREEN_H - 0.28]} />
        <meshBasicMaterial color="#0b0d0b" />
      </mesh>

      {/* nav bar */}
      <mesh position={[-1.16, 0.62, 0.002]}>
        <planeGeometry args={[0.34, 0.05]} />
        <meshBasicMaterial color="#e8e8e8" />
      </mesh>
      {[0.62, 0.88, 1.14].map((x) => (
        <mesh key={x} position={[x, 0.62, 0.002]}>
          <planeGeometry args={[0.18, 0.035]} />
          <meshBasicMaterial color="#3a3d3a" />
        </mesh>
      ))}

      {/* headline block */}
      <mesh position={[-0.62, 0.3, 0.002]}>
        <planeGeometry args={[1.42, 0.09]} />
        <meshBasicMaterial color="#f2f2f2" />
      </mesh>
      <mesh position={[-0.82, 0.14, 0.002]}>
        <planeGeometry args={[1.02, 0.09]} />
        <meshBasicMaterial color="#f2f2f2" />
      </mesh>
      <mesh position={[-0.86, -0.02, 0.002]}>
        <planeGeometry args={[0.94, 0.045]} />
        <meshBasicMaterial color="#585c58" />
      </mesh>

      {/* CTA button */}
      <mesh position={[-1.09, -0.22, 0.002]}>
        <planeGeometry args={[0.48, 0.11]} />
        <meshBasicMaterial color="#39D353" />
      </mesh>
      <mesh position={[-0.52, -0.22, 0.002]}>
        <planeGeometry args={[0.44, 0.11]} />
        <meshBasicMaterial color="#242724" />
      </mesh>

      {/* three cards */}
      {[-0.88, 0, 0.88].map((x) => (
        <group key={x} position={[x, -0.55, 0.002]}>
          <mesh>
            <planeGeometry args={[0.8, 0.42]} />
            <meshBasicMaterial color="#161916" />
          </mesh>
          <mesh position={[-0.28, 0.1, 0.002]}>
            <circleGeometry args={[0.045, 24]} />
            <meshBasicMaterial color="#39D353" />
          </mesh>
          <mesh position={[-0.02, 0.1, 0.002]}>
            <planeGeometry args={[0.38, 0.03]} />
            <meshBasicMaterial color="#4a4e4a" />
          </mesh>
          <mesh position={[0, -0.06, 0.002]}>
            <planeGeometry args={[0.62, 0.025]} />
            <meshBasicMaterial color="#333733" />
          </mesh>
          <mesh position={[-0.06, -0.13, 0.002]}>
            <planeGeometry args={[0.5, 0.025]} />
            <meshBasicMaterial color="#2b2f2b" />
          </mesh>
        </group>
      ))}

      {/* hero preview panel on the right */}
      <mesh position={[0.72, 0.2, 0.002]}>
        <planeGeometry args={[1.28, 0.72]} />
        <meshBasicMaterial color="#131613" />
      </mesh>
      <mesh position={[0.72, 0.2, 0.004]}>
        <planeGeometry args={[1.16, 0.6]} />
        <meshBasicMaterial color="#1b1f1b" />
      </mesh>
      <mesh position={[0.36, 0.34, 0.006]}>
        <circleGeometry args={[0.07, 32]} />
        <meshBasicMaterial color="#39D353" />
      </mesh>
      <mesh position={[0.78, 0.34, 0.006]}>
        <planeGeometry args={[0.56, 0.035]} />
        <meshBasicMaterial color="#454945" />
      </mesh>
      <mesh position={[0.72, 0.18, 0.006]}>
        <planeGeometry args={[1.0, 0.03]} />
        <meshBasicMaterial color="#383c38" />
      </mesh>
      <mesh position={[0.66, 0.08, 0.006]}>
        <planeGeometry args={[0.88, 0.03]} />
        <meshBasicMaterial color="#2e322e" />
      </mesh>
    </group>
  );
}

function BrowserPanel({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    const progress = scrollRef.current;

    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      -0.32 + state.pointer.x * 0.1 + Math.sin(t * 0.18) * 0.04 - progress * 0.5,
      2.5,
      delta
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      0.04 - state.pointer.y * 0.06 + Math.sin(t * 0.24) * 0.015,
      2.5,
      delta
    );
    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      Math.sin(t * 0.45) * 0.05 - progress * 0.5,
      2,
      delta
    );
    group.current.position.z = THREE.MathUtils.damp(
      group.current.position.z,
      -progress * 1.1,
      2,
      delta
    );
  });

  return (
    <group ref={group} scale={0.88}>
      {/* frame: dark glass slab */}
      <RoundedBox args={[SCREEN_W + 0.1, SCREEN_H + 0.1, 0.1]} radius={0.06} smoothness={8}>
        <meshPhysicalMaterial
          color="#141614"
          roughness={0.22}
          metalness={0.55}
          clearcoat={1}
          clearcoatRoughness={0.12}
          envMapIntensity={1.2}
        />
      </RoundedBox>

      {/* browser chrome bar */}
      <mesh position={[0, SCREEN_H / 2 - 0.075, 0.062]}>
        <planeGeometry args={[SCREEN_W - 0.12, 0.14]} />
        <meshBasicMaterial color="#181b18" />
      </mesh>
      {[-1.35, -1.26, -1.17].map((x, i) => (
        <mesh key={x} position={[x, SCREEN_H / 2 - 0.075, 0.064]}>
          <circleGeometry args={[0.02, 20]} />
          <meshBasicMaterial color={i === 0 ? "#39D353" : "#3c403c"} />
        </mesh>
      ))}
      <mesh position={[0.1, SCREEN_H / 2 - 0.075, 0.064]}>
        <planeGeometry args={[2.1, 0.06]} />
        <meshBasicMaterial color="#232723" />
      </mesh>

      <ScreenUI />

      {/* floating accent chips */}
      <group position={[-1.42, 0.68, 0.42]} rotation={[0, 0.35, 0.05]}>
        <RoundedBox args={[0.62, 0.3, 0.05]} radius={0.05} smoothness={6}>
          <meshPhysicalMaterial
            color="#161916"
            roughness={0.25}
            metalness={0.5}
            clearcoat={1}
            clearcoatRoughness={0.15}
          />
        </RoundedBox>
        <mesh position={[-0.17, 0, 0.03]}>
          <circleGeometry args={[0.06, 24]} />
          <meshBasicMaterial color="#39D353" />
        </mesh>
        <mesh position={[0.08, 0.035, 0.03]}>
          <planeGeometry args={[0.28, 0.032]} />
          <meshBasicMaterial color="#c9cec9" />
        </mesh>
        <mesh position={[0.05, -0.045, 0.03]}>
          <planeGeometry args={[0.22, 0.026]} />
          <meshBasicMaterial color="#4a4e4a" />
        </mesh>
      </group>

      <group position={[1.5, -0.74, 0.45]} rotation={[0, -0.4, -0.04]}>
        <RoundedBox args={[0.56, 0.3, 0.05]} radius={0.05} smoothness={6}>
          <meshPhysicalMaterial
            color="#161916"
            roughness={0.25}
            metalness={0.5}
            clearcoat={1}
            clearcoatRoughness={0.15}
          />
        </RoundedBox>
        <mesh position={[0, 0.04, 0.03]}>
          <planeGeometry args={[0.36, 0.05]} />
          <meshBasicMaterial color="#39D353" />
        </mesh>
        <mesh position={[0, -0.05, 0.03]}>
          <planeGeometry args={[0.3, 0.026]} />
          <meshBasicMaterial color="#4a4e4a" />
        </mesh>
      </group>
    </group>
  );
}

function makeParticlePositions() {
  const count = 120;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 7;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 4.5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 3 - 1.5;
  }
  return positions;
}

function Scene({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const [particlePositions] = useState(makeParticlePositions);

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 5]} intensity={1.1} color="#ffffff" />
      <directionalLight position={[-5, -2, 3]} intensity={0.35} color="#39D353" />
      {/* rim light for edge sheen */}
      <pointLight position={[-3, 1.5, -2]} intensity={3} color="#39D353" distance={8} />

      <Environment resolution={128}>
        <Lightformer intensity={1.6} color="#ffffff" position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer intensity={1.1} color="#39D353" position={[-5, 0, 1]} scale={[2, 4, 1]} />
        <Lightformer intensity={0.7} color="#ffffff" position={[5, -2, 2]} scale={[3, 3, 1]} />
      </Environment>

      <BrowserPanel scrollRef={scrollRef} />

      <ContactShadows
        position={[0, -1.45, 0]}
        opacity={0.5}
        scale={7}
        blur={2.6}
        far={3}
        color="#000000"
      />

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.015}
          color="#39D353"
          transparent
          opacity={0.4}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <Sparkles count={18} scale={[5, 3, 2]} size={1.8} speed={0.2} color="#8fffb0" opacity={0.35} position={[0, 0, -0.8]} />
    </>
  );
}

export function HeroScene({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.1], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <Suspense fallback={null}>
        <Scene scrollRef={scrollRef} />
      </Suspense>
    </Canvas>
  );
}
