import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface PointerCoords {
  x: number;
  y: number;
}

interface HeroOniStage3DProps {
  pointerRef: MutableRefObject<PointerCoords>;
  className?: string;
}

function createSoftGlowTexture(): THREE.CanvasTexture {
  const size = 64;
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
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.28, 'rgba(255, 120, 120, 0.85)');
    grad.addColorStop(0.65, 'rgba(194, 27, 36, 0.28)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

interface OniMonolithRigProps {
  pointerRef: MutableRefObject<PointerCoords>;
}

function OniMonolithRig({ pointerRef }: OniMonolithRigProps) {
  const rigRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const leftShardRef = useRef<THREE.Mesh>(null);
  const rightShardRef = useRef<THREE.Mesh>(null);
  const crestShardRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const targetX = pointerRef.current.x;
    const targetY = pointerRef.current.y;

    if (rigRef.current) {
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetX * 0.22,
        dt * 4.5
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        -targetY * 0.14,
        dt * 4.5
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.12;
      outerRingRef.current.rotation.x = 0.28 + Math.sin(t * 0.45) * 0.06;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= dt * 0.22;
      innerRingRef.current.rotation.y = -0.3 + Math.cos(t * 0.5) * 0.08;
    }

    if (leftShardRef.current) {
      leftShardRef.current.position.y = 0.55 + Math.sin(t * 0.9) * 0.16;
      leftShardRef.current.rotation.y += dt * 0.28;
      leftShardRef.current.rotation.z = 0.42 + Math.sin(t * 0.7) * 0.05;
    }

    if (rightShardRef.current) {
      rightShardRef.current.position.y = -0.35 + Math.cos(t * 0.85) * 0.18;
      rightShardRef.current.rotation.y -= dt * 0.32;
      rightShardRef.current.rotation.z = -0.38 + Math.cos(t * 0.6) * 0.05;
    }

    if (crestShardRef.current) {
      crestShardRef.current.position.y = 1.45 + Math.sin(t * 1.1) * 0.12;
      crestShardRef.current.rotation.y += dt * 0.45;
    }

    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(
        lightRef.current.position.x,
        targetX * 3.2,
        dt * 5
      );
      lightRef.current.position.y = THREE.MathUtils.lerp(
        lightRef.current.position.y,
        1.2 + targetY * 2.1,
        dt * 5
      );
    }
  });

  return (
    <group ref={rigRef}>
      <ambientLight intensity={0.45} color="#5b080d" />
      <directionalLight position={[-3, 4, 3]} intensity={1.15} color="#f2f0ed" />
      <pointLight
        ref={lightRef}
        position={[0.6, 1.2, 2.8]}
        intensity={9}
        distance={10}
        color="#ff2b3a"
      />
      <pointLight position={[-2.2, -1.8, 1.5]} intensity={4.2} distance={8} color="#8f1018" />

      {/* Outer ceremonial Oni ring */}
      <mesh ref={outerRingRef} position={[0.1, 0.05, -2.2]}>
        <torusGeometry args={[2.55, 0.018, 12, 72]} />
        <meshStandardMaterial
          color="#c21b24"
          emissive="#8f1018"
          emissiveIntensity={1.6}
          metalness={0.85}
          roughness={0.22}
          transparent
          opacity={0.78}
        />
      </mesh>

      {/* Inner beveled octagonal-style wire ring */}
      <mesh ref={innerRingRef} position={[0.1, 0.05, -1.7]}>
        <torusGeometry args={[1.9, 0.025, 8, 8]} />
        <meshStandardMaterial
          color="#f2f0ed"
          emissive="#c21b24"
          emissiveIntensity={0.85}
          metalness={0.9}
          roughness={0.2}
          transparent
          opacity={0.42}
        />
      </mesh>

      {/* Left floating katana-obsidian shard */}
      <mesh ref={leftShardRef} position={[-2.05, 0.55, -1.2]} scale={[0.26, 0.92, 0.22]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#171717"
          emissive="#5b080d"
          emissiveIntensity={0.9}
          metalness={0.92}
          roughness={0.18}
        />
      </mesh>

      {/* Right floating crimson shard */}
      <mesh ref={rightShardRef} position={[2.15, -0.35, -1.35]} scale={[0.24, 0.86, 0.22]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#8f1018"
          emissive="#c21b24"
          emissiveIntensity={0.95}
          metalness={0.85}
          roughness={0.24}
        />
      </mesh>

      {/* Upper floating horn-diamond talisman */}
      <mesh ref={crestShardRef} position={[1.45, 1.45, -1.6]} scale={[0.16, 0.42, 0.16]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#f2f0ed"
          emissive="#c21b24"
          emissiveIntensity={0.65}
          metalness={0.88}
          roughness={0.16}
        />
      </mesh>
    </group>
  );
}

function EmberField3D({
  count = 135,
  pointerRef,
}: {
  count?: number;
  pointerRef: MutableRefObject<PointerCoords>;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const glowTexture = useMemo(() => createSoftGlowTexture(), []);

  useEffect(() => {
    return () => {
      glowTexture.dispose();
    };
  }, [glowTexture]);

  const { positions, colors, speeds, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const phs = new Float32Array(count);

    const crimsonColor = new THREE.Color('#ff2b3a');
    const bloodColor = new THREE.Color('#8f1018');
    const boneColor = new THREE.Color('#f2f0ed');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8.2;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6.4;
      pos[i * 3 + 2] = -3.8 + Math.random() * 4.6;

      spd[i] = 0.25 + Math.random() * 0.55;
      phs[i] = Math.random() * Math.PI * 2;

      const pick = Math.random();
      const c = pick > 0.84 ? boneColor : pick > 0.3 ? crimsonColor : bloodColor;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col, speeds: spd, phases: phs };
  }, [count]);

  useFrame((state, delta) => {
    const points = pointsRef.current;
    if (!points) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const attr = points.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3 + 1] += speeds[i] * dt;
      arr[i3] += Math.sin(t * 0.9 + phases[i]) * dt * 0.14;
      if (arr[i3 + 1] > 3.2) {
        arr[i3 + 1] = -3.2;
        arr[i3] = (Math.random() - 0.5) * 8.2;
      }
    }
    attr.needsUpdate = true;

    points.rotation.y = THREE.MathUtils.lerp(
      points.rotation.y,
      pointerRef.current.x * 0.12,
      dt * 3
    );
    points.rotation.x = THREE.MathUtils.lerp(
      points.rotation.x,
      -pointerRef.current.y * 0.08,
      dt * 3
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.14}
        map={glowTexture}
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/**
 * Interactive WebGL 3D Oni arena backdrop for the Hero character stage.
 * Lazy-loaded with zero external 3D asset dependencies so it renders deterministically.
 */
export function HeroOniStage3D({ pointerRef, className = '' }: HeroOniStage3DProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.2], fov: 42, near: 0.1, far: 30 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >
        <OniMonolithRig pointerRef={pointerRef} />
        <EmberField3D pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}

export default HeroOniStage3D;
