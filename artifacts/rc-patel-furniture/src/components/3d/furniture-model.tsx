import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Box, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

export function FurnitureModel() {
  const groupRef = useRef<THREE.Group>(null);
  
  // Slowly rotate the entire abstract furniture piece
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  const woodMaterial = useMemo(() => new THREE.MeshStandardMaterial({ 
    color: '#8b5a2b',
    roughness: 0.8,
    metalness: 0.1,
  }), []);

  const cushionMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#f5f5f0',
    roughness: 0.9,
    metalness: 0.05,
  }), []);

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Abstract Chair/Sofa constructed from primitives */}
      
      {/* Base/Seat */}
      <Box args={[3, 0.4, 2.5]} position={[0, 0.2, 0]} material={cushionMaterial} castShadow receiveShadow />
      
      {/* Backrest */}
      <Box args={[3, 2, 0.4]} position={[0, 1.4, -1.05]} material={cushionMaterial} castShadow receiveShadow />
      
      {/* Left Armrest */}
      <Box args={[0.4, 1.2, 2.5]} position={[-1.3, 0.8, 0]} material={cushionMaterial} castShadow receiveShadow />
      
      {/* Right Armrest */}
      <Box args={[0.4, 1.2, 2.5]} position={[1.3, 0.8, 0]} material={cushionMaterial} castShadow receiveShadow />
      
      {/* Legs */}
      <Cylinder args={[0.1, 0.05, 0.8]} position={[-1.3, -0.4, 1.0]} material={woodMaterial} castShadow receiveShadow />
      <Cylinder args={[0.1, 0.05, 0.8]} position={[1.3, -0.4, 1.0]} material={woodMaterial} castShadow receiveShadow />
      <Cylinder args={[0.1, 0.05, 0.8]} position={[-1.3, -0.4, -1.0]} material={woodMaterial} castShadow receiveShadow />
      <Cylinder args={[0.1, 0.05, 0.8]} position={[1.3, -0.4, -1.0]} material={woodMaterial} castShadow receiveShadow />
    </group>
  );
}
