'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { useSpring } from '@react-spring/three';
import * as THREE from 'three';

interface TarotSceneProps {
  children: React.ReactNode;
  enableOrbit?: boolean;
  cameraPosition?: [number, number, number];
  cameraTarget?: [number, number, number];
  cameraFov?: number;
}

export function TarotScene({
  children,
  enableOrbit = false,
  cameraPosition = [0, 2, 5],
  cameraTarget = [0, 0, 0],
  cameraFov = 50,
}: TarotSceneProps) {
  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas
        shadows
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <SceneContent
            enableOrbit={enableOrbit}
            cameraPosition={cameraPosition}
            cameraTarget={cameraTarget}
            cameraFov={cameraFov}
          >
            {children}
          </SceneContent>
        </Suspense>
      </Canvas>
    </div>
  );
}

// Animated camera component
function AnimatedCamera({
  position,
  target,
  fov,
}: {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}) {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  
  const { camX, camY, camZ, targetX, targetY, targetZ } = useSpring({
    camX: position[0],
    camY: position[1],
    camZ: position[2],
    targetX: target[0],
    targetY: target[1],
    targetZ: target[2],
    config: { mass: 1, tension: 80, friction: 20 },
  });

  useFrame(() => {
    if (cameraRef.current) {
      cameraRef.current.position.set(camX.get(), camY.get(), camZ.get());
      cameraRef.current.lookAt(targetX.get(), targetY.get(), targetZ.get());
    }
  });

  return <PerspectiveCamera ref={cameraRef} makeDefault fov={fov} />;
}

function SceneContent({
  children,
  enableOrbit,
  cameraPosition,
  cameraTarget,
  cameraFov,
}: {
  children: React.ReactNode;
  enableOrbit: boolean;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  cameraFov: number;
}) {
  return (
    <>
      {/* Animated Camera */}
      <AnimatedCamera position={cameraPosition} target={cameraTarget} fov={cameraFov} />
      
      {/* Lighting - Increased intensity for better card visibility */}
      <ambientLight intensity={1.2} />
      <directionalLight
        position={[0, 10, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      {/* Fill lights to reduce shadows on cards */}
      <directionalLight position={[-5, 5, 5]} intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} />
      <pointLight position={[0, 3, 0]} intensity={0.8} color="#ffffff" />

      {/* Simple flat surface */}
      <TableSurface />

      {/* Scene content */}
      {children}

      {/* Controls */}
      {enableOrbit && (
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.5}
          minDistance={3}
          maxDistance={10}
        />
      )}
    </>
  );
}

function TableSurface() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial
        color="#0a0a15"
        roughness={0.8}
        metalness={0.1}
      />
    </mesh>
  );
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#6b21a8" wireframe />
    </mesh>
  );
}

// Reading table layout component
export function ReadingTable({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <group position={[0, 0, 0]}>
      {/* Mystical circle on the table */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.49, 0]}>
        <ringGeometry args={[2.5, 3, 64]} />
        <meshStandardMaterial
          color="#6b21a8"
          opacity={0.3}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Inner circle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.48, 0]}>
        <ringGeometry args={[1.8, 2, 64]} />
        <meshStandardMaterial
          color="#a855f7"
          opacity={0.2}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Content */}
      {children}
    </group>
  );
}
