import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';

function SecurityGlobe() {
  const globeRef = useRef();

  useFrame((state, delta) => {
    if (globeRef.current) {
      // Slow, deliberate rotation
      globeRef.current.rotation.y += delta * 0.05;
      globeRef.current.rotation.x += delta * 0.02;
      
      // Slight mouse interaction
      const mouseX = state.pointer.x;
      const mouseY = state.pointer.y;
      globeRef.current.rotation.y += mouseX * 0.01;
      globeRef.current.rotation.x += mouseY * 0.01;
    }
  });

  return (
    <group ref={globeRef}>
      {/* Outer Wireframe Globe - Represents global tech network */}
      <Sphere args={[2.5, 32, 32]}>
        <meshBasicMaterial 
          color="#C5A059" 
          wireframe={true} 
          transparent={true} 
          opacity={0.15} 
        />
      </Sphere>

      {/* Inner Core - Solid dark sphere to give it volume and hide backlines slightly */}
      <Sphere args={[2.4, 32, 32]}>
        <meshBasicMaterial color="#070709" />
      </Sphere>

      {/* Subtle pulse/glow layer */}
      <Sphere args={[2.6, 64, 64]}>
        <MeshDistortMaterial 
          color="#C5A059" 
          transparent={true} 
          opacity={0.03} 
          distort={0.2} 
          speed={2} 
        />
      </Sphere>
    </group>
  );
}

function GridFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry args={[50, 50, 50, 50]} />
      <meshBasicMaterial 
        color="#C5A059" 
        wireframe={true} 
        transparent={true} 
        opacity={0.05} 
      />
    </mesh>
  );
}

export default function Hero3DBackground() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        {/* Fog to fade out the grid in the distance */}
        <fog attach="fog" args={['#070709', 3, 10]} />
        <ambientLight intensity={0.5} />
        
        <SecurityGlobe />
        <GridFloor />
      </Canvas>
      
      {/* Vignette overlay for a more cinematic look */}
      <div style={{ 
        position: 'absolute', 
        top: 0, left: 0, width: '100%', height: '100%', 
        background: 'radial-gradient(circle, transparent 40%, #070709 100%)',
        zIndex: 1 
      }}></div>
    </div>
  );
}
