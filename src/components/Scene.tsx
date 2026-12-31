import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';
import { ErrorBoundary } from './ErrorBoundary';

const PremiumShape = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.1;
      meshRef.current.rotation.y += delta * 0.15;
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x -= delta * 0.05;
      wireframeRef.current.rotation.y -= delta * 0.08;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.5, 0]} />
        <meshPhysicalMaterial
          color="#d4d4d8"
          metalness={0.25}
          roughness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.1}
          iridescence={0.9}
          iridescenceIOR={1.4}
          reflectivity={0.9}
        />
      </mesh>

      {/* Outer Wireframe Shell */}
      <mesh ref={wireframeRef}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial
          color="#52525b"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>
    </Float>
  );
};

export const Scene = () => {
  return (
    <ErrorBoundary fallback={<div className="absolute inset-0 -z-10 h-full w-full" aria-hidden="true" />}>
      <div className="absolute inset-0 -z-10 h-full w-full opacity-85 mix-blend-screen">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 7], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.25} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#ffffff" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#444444" />
          <PresentationControls
            global
            rotation={[0, -Math.PI / 4, 0]}
            polar={[-Math.PI / 3, Math.PI / 3]}
            azimuth={[-Math.PI / 1.4, Math.PI / 2]}
          >
            <PremiumShape />
          </PresentationControls>
          <Environment resolution={64}>
            <Lightformer form="rect" intensity={2} position={[0, 5, -5]} scale={[10, 5, 1]} color="#ffffff" />
            <Lightformer form="circle" intensity={1.5} position={[-5, 2, 5]} scale={4} color="#a1a1aa" />
            <Lightformer form="rect" intensity={1} position={[5, -3, 2]} scale={[6, 4, 1]} color="#52525b" />
          </Environment>
        </Canvas>
      </div>
    </ErrorBoundary>
  );
};
