import os

orbit_chain_code = """import React, { useRef, useMemo } from 'react';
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
"""

landing_code = """import React from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { InteractiveBlockchain } from '../components/3d/InteractiveBlockchain';
import { ArrowRight, FileText, ShieldCheck, Database } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="bg-transparent relative font-sans text-slate-900" style={{ height: '400vh' }}>
      
      {/* 3D Chain Base - FIXED in background */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-slate-50 to-[#e8f0f2]">
        {/* The camera is static, positioned far enough back to see the whole ring */}
        <Canvas camera={{ position: [0, 2, 28], fov: 45 }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 20, 10]} intensity={2} />
          <pointLight position={[-10, -10, -10]} intensity={1.5} color="#14b8a6" />
          <InteractiveBlockchain />
        </Canvas>
      </div>

      {/* Foreground Scrollable Content */}
      <div className="absolute top-0 left-0 right-0 z-10 w-full pointer-events-none">
        
        {/* Navbar (Sticky) */}
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-8 max-w-7xl mx-auto pointer-events-auto">
          <div className="text-2xl font-bold tracking-tighter text-slate-900 flex items-center gap-2">
            <div className="w-6 h-6 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 shadow-lg shadow-teal-500/30 flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
            VERICHAIN
          </div>
          <div className="flex gap-4">
            <button onClick={() => navigate('/dashboard')} className="px-6 py-2.5 rounded-full text-sm font-bold hover:bg-white/80 transition-colors bg-white/50 backdrop-blur-md shadow-sm">
              Sign In
            </button>
            <button onClick={() => navigate('/dashboard')} className="px-6 py-2.5 rounded-full bg-slate-800 text-white text-sm font-bold hover:bg-slate-900 transition-colors shadow-xl shadow-slate-900/20">
              Launch Dashboard
            </button>
          </div>
        </nav>

        {/* Section 1: Hero */}
        <section className="h-screen flex flex-col items-center justify-center px-8 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl mx-auto text-center glass-card p-16 rounded-[3rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] bg-white/60 relative overflow-hidden mt-20"
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[1.05] text-slate-900 mb-6 relative z-10">
              Your identity.<br/>
              Your assets.<br/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-emerald-500">Verified on-chain.</span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-10 max-w-xl mx-auto font-medium relative z-10">
              Scroll down to journey around the blockchain. Discover the enterprise standard for digital identity and social recovery.
            </p>

            <div className="flex justify-center gap-6 relative z-10">
              <div className="group flex items-center gap-2 px-8 py-4 rounded-full bg-slate-900 text-white font-bold shadow-xl shadow-slate-900/20 animate-bounce cursor-default">
                Scroll to rotate network ?
              </div>
            </div>
          </motion.div>
        </section>

        {/* Section 2: Identity & Documents */}
        <section className="h-screen flex items-center justify-start px-8 max-w-7xl mx-auto pointer-events-auto">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            className="glass-card p-12 max-w-lg bg-white/70"
          >
            <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6 shadow-inner">
              <FileText className="w-8 h-8" />
            </div>
            <h2 className="text-4xl font-bold mb-4 text-slate-800">Immutable Documents</h2>
            <p className="text-slate-600 text-lg font-medium">Every document is hashed and stored securely. The blockchain ensures your digital assets can never be altered or forged.</p>
          </motion.div>
        </section>

        {/* Section 3: Guardians */}
        <section className="h-screen flex items-center justify-end px-8 max-w-7xl mx-auto pointer-events-auto">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            className="glass-card p-12 max-w-lg bg-white/70"
          >
            <div className="w-16 h-16 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center mb-6 shadow-inner">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h2 className="text-4xl font-bold mb-4 text-slate-800">N-of-M Social Recovery</h2>
            <p className="text-slate-600 text-lg font-medium">Lose your keys? No problem. Verichain's guardian system allows trusted nodes to recover your verified identity seamlessly.</p>
          </motion.div>
        </section>

        {/* Section 4: Final CTA */}
        <section className="h-screen flex items-center justify-center px-8 pointer-events-auto">
          <div className="text-center glass-card p-20 max-w-3xl bg-white/80 backdrop-blur-3xl shadow-2xl shadow-teal-500/10">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-8 shadow-inner">
              <Database className="w-10 h-10" />
            </div>
            <h2 className="text-6xl font-bold mb-8 text-slate-900 tracking-tight">Ready to enter the chain?</h2>
            <button onClick={() => navigate('/dashboard')} className="group flex items-center gap-3 px-12 py-6 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold text-xl hover:shadow-2xl hover:shadow-teal-500/30 hover:-translate-y-1 transition-all mx-auto">
              Launch Dashboard
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
"""

files = {
    "src/components/3d/InteractiveBlockchain.tsx": orbit_chain_code,
    "src/pages/Landing.tsx": landing_code,
}

for path, content in files.items():
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
