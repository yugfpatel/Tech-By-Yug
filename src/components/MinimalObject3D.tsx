import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';
import { ErrorBoundary } from './ErrorBoundary';

const ArchitecturalSculpture = () => {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.x += delta * 0.08;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.1;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={groupRef}>
        {/* Precision-machined center torus */}
        <mesh>
          <torusGeometry args={[1.05, 0.22, 64, 160]} />
          <meshPhysicalMaterial
            color="#18181b"
            metalness={0.85}
            roughness={0.22}
            clearcoat={0.6}
            clearcoatRoughness={0.2}
            reflectivity={0.9}
          />
        </mesh>

        {/* Fine brushed-silver outer orbital ring */}
        <mesh ref={outerRingRef} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[1.65, 0.022, 32, 180]} />
          <meshStandardMaterial
            color="#e4e4e7"
            metalness={0.95}
            roughness={0.18}
          />
        </mesh>

        {/* Fine graphite inner orbital ring */}
        <mesh ref={innerRingRef} rotation={[-Math.PI / 4, 0.5, 0.4]}>
          <torusGeometry args={[1.42, 0.014, 32, 160]} />
          <meshStandardMaterial
            color="#71717a"
            metalness={0.9}
            roughness={0.25}
          />
        </mesh>

        {/* Subtle matte core sphere */}
        <mesh>
          <sphereGeometry args={[0.34, 48, 48]} />
          <meshStandardMaterial
            color="#f4f4f5"
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
      </group>
    </Float>
  );
};

export const MinimalObject3D = () => {
  return (
    <ErrorBoundary fallback={<div className="h-full w-full" aria-hidden="true" />}>
      <div className="h-full w-full cursor-grab active:cursor-grabbing">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 5.6], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.2} />
          <directionalLight position={[5, 6, 5]} intensity={1.8} color="#ffffff" />
          <directionalLight position={[-5, -4, -3]} intensity={0.7} color="#a1a1aa" />
          <PresentationControls
            global
            snap
            rotation={[0.15, -0.3, 0]}
            polar={[-Math.PI / 3, Math.PI / 3]}
            azimuth={[-Math.PI / 1.6, Math.PI / 1.6]}
          >
            <ArchitecturalSculpture />
          </PresentationControls>
          <Environment resolution={128}>
            <Lightformer form="rect" intensity={2.4} position={[0, 5, 2]} scale={[8, 2, 1]} color="#ffffff" />
            <Lightformer form="rect" intensity={1.2} position={[-6, 1, 3]} scale={[3, 6, 1]} color="#d4d4d8" />
            <Lightformer form="rect" intensity={0.9} position={[6, -2, 2]} scale={[4, 4, 1]} color="#52525b" />
          </Environment>
        </Canvas>
      </div>
    </ErrorBoundary>
  );
};
