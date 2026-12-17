import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { PointerCoords } from './HeroOniStage3D';

interface JerseyStage3DProps {
  pointerRef: MutableRefObject<PointerCoords>;
  className?: string;
}

function createSparkTexture(): THREE.CanvasTexture {
  const size = 48;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(242, 240, 237, 1)');
    grad.addColorStop(0.35, 'rgba(194, 27, 36, 0.8)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function ArenaRings({ pointerRef }: { pointerRef: MutableRefObject<PointerCoords> }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointerRef.current.x * 0.25,
        dt * 4
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointerRef.current.y * 0.18,
        dt * 4
      );
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.16;
      ringARef.current.rotation.x = 0.45 + Math.sin(t * 0.5) * 0.08;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.24;
      ringBRef.current.rotation.y = -0.35 + Math.cos(t * 0.4) * 0.08;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.z += dt * 0.09;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.4} color="#5b080d" />
      <pointLight position={[2.2, 2, 2.5]} intensity={7} color="#f2f0ed" />
      <pointLight position={[-2, -1.5, 2]} intensity={8} color="#c21b24" />

      <mesh ref={ringARef} position={[0, 0, -1.4]}>
        <torusGeometry args={[2.1, 0.018, 12, 64]} />
        <meshStandardMaterial
          color="#f2f0ed"
          emissive="#c21b24"
          emissiveIntensity={1.1}
          metalness={0.88}
          roughness={0.2}
          transparent
          opacity={0.45}
        />
      </mesh>

      <mesh ref={ringBRef} position={[0, 0, -1.8]}>
        <torusGeometry args={[1.65, 0.022, 8, 8]} />
        <meshStandardMaterial
          color="#c21b24"
          emissive="#8f1018"
          emissiveIntensity={1.4}
          metalness={0.85}
          roughness={0.25}
          transparent
          opacity={0.62}
        />
      </mesh>

      <mesh ref={ringCRef} position={[0, 0, -2.4]}>
        <torusGeometry args={[2.65, 0.014, 10, 6]} />
        <meshStandardMaterial
          color="#5b080d"
          emissive="#c21b24"
          emissiveIntensity={0.9}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

function ArenaSparks({ count = 75 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const texture = useMemo(() => createSparkTexture(), []);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 6.5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 5.8;
      pos[i * 3 + 2] = -2.8 + Math.random() * 2.8;
      spd[i] = 0.2 + Math.random() * 0.4;
    }
    return { positions: pos, speeds: spd };
  }, [count]);

  useFrame((_state, delta) => {
    if (!ref.current) return;
    const dt = Math.min(delta, 0.05);
    const attr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * dt;
      if (arr[i * 3 + 1] > 2.9) {
        arr[i * 3 + 1] = -2.9;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        map={texture}
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Interactive 3D orbital stage behind the official RED PARADOX jersey.
 */
export function JerseyStage3D({ pointerRef, className = '' }: JerseyStage3DProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 42, near: 0.1, far: 25 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ArenaRings pointerRef={pointerRef} />
        <ArenaSparks />
      </Canvas>
    </div>
  );
}

export default JerseyStage3D;
