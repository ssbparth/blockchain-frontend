import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, RoundedBox, Float } from '@react-three/drei';
import * as THREE from 'three';

const CHAIN_BLOCKS = [
  { id: 'genesis', label: 'GENESIS BLOCK', color: '#14b8a6' },
  { id: 'identity', label: 'IDENTITY STATE', color: '#06b6d4' },
  { id: 'document', label: 'DOCUMENT HASH', color: '#8b5cf6' },
  { id: 'ipfs', label: 'IPFS PAYLOAD', color: '#6366f1' },
  { id: 'verified', label: 'VERIFIED NODE', color: '#10b981' },
  { id: 'audit', label: 'AUDIT LEDGER', color: '#3b82f6' }
];

// Calculate positions in a ring
const RADIUS = 14;
const blocksWithPositions = CHAIN_BLOCKS.map((block, i) => {
  const angle = (i / CHAIN_BLOCKS.length) * Math.PI * 2;
  return {
    ...block,
    pos: [
      Math.cos(angle) * RADIUS,
      Math.sin(angle * 3) * 1.5, // Subtle wave up and down
      Math.sin(angle) * RADIUS
    ]
  };
});

const Block = ({ data, index }: any) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
      meshRef.current.rotation.x += delta * 0.1;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.4;
      innerRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group position={data.pos as any}>
        {/* Outer Glass Block */}
        <RoundedBox ref={meshRef} args={[3.5, 3.5, 3.5]} radius={0.3} smoothness={4}>
          <meshPhysicalMaterial 
            color="#ffffff"
            transmission={0.95}
            opacity={1}
            transparent
            roughness={0.05}
            ior={1.4}
            thickness={2.5}
            clearcoat={1}
          />
        </RoundedBox>
        
        {/* Inner Glowing Core */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[1.2]} />
          <meshBasicMaterial color={data.color} wireframe />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshBasicMaterial color={data.color} transparent opacity={0.8} />
        </mesh>

        {/* Floating Holographic Label */}
        <Html center position={[0, -3.5, 0]} className="pointer-events-none">
          <div className="glass-card px-5 py-2 flex flex-col items-center border border-white/60 shadow-2xl bg-white/70 backdrop-blur-xl rounded-2xl w-48 transition-opacity">
            <span className="text-[10px] font-bold tracking-widest text-slate-400 mb-1">BLOCK #{index}</span>
            <span className="text-sm font-bold tracking-widest text-slate-800 text-center">{data.label}</span>
          </div>
        </Html>
      </group>
    </Float>
  );
};

const DataStream = ({ start, end, color }: any) => {
  const curve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(...start),
      new THREE.Vector3((start[0]+end[0])/2, (start[1]+end[1])/2 + 2, (start[2]+end[2])/2),
      new THREE.Vector3(...end)
    ]);
  }, [start, end]);

  return (
    <group>
      {/* Thick glowing connection tube */}
      <mesh>
        <tubeGeometry args={[curve, 32, 0.15, 8, false]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} />
      </mesh>
      <mesh>
        <tubeGeometry args={[curve, 32, 0.05, 8, false]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
      </mesh>
    </group>
  );
};

export const InteractiveBlockchain = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    
    // Calculate scroll progress
    const scrollY = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const scrollProgress = maxScroll > 0 ? scrollY / maxScroll : 0;
    
    // Rotate the ENTIRE chain around the Y axis based on scroll.
    const targetRotationY = scrollProgress * Math.PI * 1.5; 
    
    // Smoothly interpolate group rotation
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.05);
    
    // Slight tilt based on scroll
    const targetRotationX = (scrollProgress * 0.2) + 0.1;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.05);
  });

  return (
    <group ref={groupRef}>
      {/* Glass Blocks */}
      {blocksWithPositions.map((block, i) => (
        <Block key={block.id} data={block} index={i} />
      ))}

      {/* Energy Connections in a closed loop (Ring) */}
      {blocksWithPositions.map((block, i) => {
        const nextBlock = blocksWithPositions[(i + 1) % blocksWithPositions.length];
        return (
          <DataStream 
            key={i} 
            start={block.pos} 
            end={nextBlock.pos} 
            color={block.color} 
          />
        );
      })}

      {/* Deep Space / Network Dust */}
      {Array.from({ length: 200 }).map((_, i) => (
        <mesh 
          key={'dust'+i} 
          position={[(Math.random()-0.5)*60, (Math.random()-0.5)*40, (Math.random()-0.5)*60]}
        >
          <sphereGeometry args={[0.08]} />
          <meshBasicMaterial color="#94a3b8" transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
};
