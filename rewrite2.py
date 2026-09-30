import os

interactive_blockchain_code = """import React, { useRef, useState, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, Line, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const CORE_NODES = [
  { id: 'identity', label: 'IDENTITY', pos: [-5, 1, 1], desc: 'Root Profile' },
  { id: 'document', label: 'DOCUMENT', pos: [-2, 3, -1], desc: 'Digital Asset' },
  { id: 'ipfs', label: 'IPFS', pos: [1, 3.5, -2], desc: 'Decentralized Storage' },
  { id: 'blockchain', label: 'BLOCKCHAIN', pos: [4, 1.5, -1], desc: 'Immutable Ledger' },
  { id: 'verified', label: 'VERIFIED', pos: [5, -1.5, 0], desc: 'On-Chain Truth' },
  { id: 'guardian', label: 'GUARDIAN', pos: [-4, -2, 2], desc: 'Social Recovery' },
  { id: 'audit', label: 'AUDIT', pos: [2, -3, 1], desc: 'Event Trail' }
];

const EDGES = [
  ['identity', 'document'],
  ['document', 'ipfs'],
  ['ipfs', 'blockchain'],
  ['blockchain', 'verified'],
  ['identity', 'guardian'],
  ['blockchain', 'audit'],
  ['document', 'audit']
];

const PATH_SEQUENCE = ['identity', 'document', 'ipfs', 'blockchain', 'verified'];

const NodeInfoCard = ({ node, isVisible }: { node: any, isVisible: boolean }) => (
  <Html center className={`transition-all duration-500 pointer-events-none ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
    <div className="glass-panel px-4 py-2 flex flex-col items-center justify-center whitespace-nowrap mt-16 bg-white/80 backdrop-blur-xl border border-white shadow-2xl rounded-2xl">
      <span className="text-xs font-bold tracking-widest text-teal-600">{node.label}</span>
      <span className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">{node.desc}</span>
    </div>
  </Html>
);

const Node = ({ node, hoveredNode, setHoveredNode, introStep }: any) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const isHovered = hoveredNode === node.id;
  
  // Cinematic entrance timing
  const appearDelay = useMemo(() => CORE_NODES.findIndex(n => n.id === node.id) * 0.2, [node.id]);
  const [scale, setScale] = useState(0);

  useFrame((state, delta) => {
    // Entrance animation
    if (introStep >= 1) {
      const targetScale = introStep >= 2 ? (isHovered ? 1.5 : 1) : 0;
      if (state.clock.elapsedTime > appearDelay) {
        setScale(THREE.MathUtils.lerp(scale, targetScale, delta * 4));
      }
    }

    if (meshRef.current) {
      meshRef.current.scale.setScalar(scale);
      meshRef.current.position.y = node.pos[1] + Math.sin(state.clock.elapsedTime * 2 + appearDelay) * 0.1;
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(scale * 1.8);
      glowRef.current.position.y = node.pos[1] + Math.sin(state.clock.elapsedTime * 2 + appearDelay) * 0.1;
      (glowRef.current.material as THREE.MeshBasicMaterial).opacity = isHovered ? 0.4 : 0.1;
    }
  });

  return (
    <group position={[node.pos[0], 0, node.pos[2]]}>
      <mesh 
        ref={meshRef}
        onPointerOver={() => setHoveredNode(node.id)}
        onPointerOut={() => setHoveredNode(null)}
      >
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshPhysicalMaterial 
          color={isHovered ? "#06b6d4" : "#cbd5e1"} 
          transmission={0.9} 
          opacity={1} 
          metalness={0.1}
          roughness={0.1}
          ior={1.5}
          thickness={0.5}
        />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.1} depthWrite={false} />
      </mesh>
      <NodeInfoCard node={node} isVisible={isHovered || introStep === 4} />
    </group>
  );
};

const DataParticle = ({ start, end, active }: any) => {
  const ref = useRef<THREE.Mesh>(null);
  const [progress, setProgress] = useState(0);

  useFrame((state, delta) => {
    if (!active || !ref.current) return;
    
    setProgress(p => {
      const next = p + delta * 1.5;
      return next > 1 ? 0 : next;
    });

    const currentPos = new THREE.Vector3().lerpVectors(
      new THREE.Vector3(...start),
      new THREE.Vector3(...end),
      progress
    );
    
    ref.current.position.copy(currentPos);
  });

  if (!active) return null;

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshBasicMaterial color="#8b5cf6" />
    </mesh>
  );
};

export const InteractiveBlockchain = ({ onIntroComplete }: { onIntroComplete: () => void }) => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [introStep, setIntroStep] = useState(0);
  const { mouse, camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    // Cinematic sequence
    setTimeout(() => setIntroStep(1), 500); // Node 1 appears
    setTimeout(() => setIntroStep(2), 2000); // All nodes build
    setTimeout(() => setIntroStep(3), 3500); // Data path travels
    setTimeout(() => {
      setIntroStep(4);
      onIntroComplete();
    }, 5500); // Done
  }, [onIntroComplete]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Parallax effect based on mouse
      const targetX = (mouse.x * 0.5);
      const targetY = (mouse.y * 0.5);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX * 0.2, delta * 2);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY * 0.2, delta * 2);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Background Ambient Nodes for depth */}
      {Array.from({ length: 40 }).map((_, i) => (
        <Sphere key={'bg'+i} args={[0.05]} position={[(Math.random()-0.5)*20, (Math.random()-0.5)*15, (Math.random()-0.5)*10 - 5]}>
          <meshBasicMaterial color="#e2e8f0" transparent opacity={0.3} />
        </Sphere>
      ))}

      {/* Core Nodes */}
      {CORE_NODES.map(node => (
        <Node 
          key={node.id} 
          node={node} 
          hoveredNode={hoveredNode} 
          setHoveredNode={setHoveredNode} 
          introStep={introStep} 
        />
      ))}

      {/* Connections & Particles */}
      {EDGES.map((edge, i) => {
        const startNode = CORE_NODES.find(n => n.id === edge[0])!;
        const endNode = CORE_NODES.find(n => n.id === edge[1])!;
        const isPathActive = introStep >= 3 && PATH_SEQUENCE.includes(edge[0]) && PATH_SEQUENCE.includes(edge[1]);
        const isHoverActive = hoveredNode === edge[0] || hoveredNode === edge[1];
        
        return (
          <group key={i}>
            <Line
              points={[startNode.pos as any, endNode.pos as any]}
              color={isHoverActive || isPathActive ? "#06b6d4" : "#e2e8f0"}
              lineWidth={isHoverActive || isPathActive ? 2 : 1}
              transparent
              opacity={isHoverActive || isPathActive ? 0.6 : 0.2}
            />
            <DataParticle 
              start={startNode.pos} 
              end={endNode.pos} 
              active={isPathActive || isHoverActive} 
            />
          </group>
        );
      })}
    </group>
  );
};
"""

landing_code = """import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { InteractiveBlockchain } from '../components/3d/InteractiveBlockchain';
import { ArrowRight, FileText, Hash, Link, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <div className="bg-white min-h-screen relative overflow-hidden text-slate-900 font-sans">
      
      {/* 3D Interactive Blockchain Base */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-slate-50 to-white">
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <InteractiveBlockchain onIntroComplete={() => setIntroComplete(true)} />
        </Canvas>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full h-full pointer-events-none">
        
        {/* Navbar */}
        <nav className="flex justify-between items-center p-8 max-w-7xl mx-auto pointer-events-auto">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-2xl font-bold tracking-tighter text-slate-900 flex items-center gap-2"
          >
            <div className="w-4 h-4 rounded-full bg-teal-500 shadow-[0_0_15px_rgba(20,184,166,0.5)]" />
            VERICHAIN
          </motion.div>
          <div className="flex gap-4">
            <button onClick={() => navigate('/dashboard')} className="px-6 py-2.5 rounded-full text-sm font-medium hover:bg-slate-100 transition-colors bg-white/50 backdrop-blur-md">
              Sign In
            </button>
            <button onClick={() => navigate('/dashboard')} className="px-6 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors shadow-xl shadow-slate-900/20">
              Launch App
            </button>
          </div>
        </nav>

        {/* Hero Content - Placed INSIDE the network visually */}
        <main className="min-h-screen flex flex-col items-center justify-center -mt-20 px-8">
          <AnimatePresence>
            {introComplete && (
              <motion.div
                initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-4xl mx-auto text-center pointer-events-auto glass-card p-16 rounded-[3rem] bg-white/40 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border-white/60 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-white/40 pointer-events-none" />
                
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[1.05] text-slate-900 mb-6 relative z-10">
                  Your identity.<br/>
                  Your assets.<br/>
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-emerald-500">Verified on-chain.</span>
                </h1>
                
                <p className="text-xl text-slate-600 mb-10 max-w-xl mx-auto font-light relative z-10">
                  The enterprise standard for digital identity, document tokenization, and secure social recovery.
                </p>

                <div className="flex justify-center gap-6 relative z-10">
                  <button onClick={() => navigate('/dashboard')} className="group flex items-center gap-2 px-8 py-4 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 hover:shadow-2xl hover:-translate-y-0.5">
                    Explore Network
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Scrolling Demo Section */}
        {introComplete && (
          <div className="min-h-screen bg-white/70 backdrop-blur-3xl border-t border-white pointer-events-auto">
            <div className="max-w-7xl mx-auto px-8 py-32">
              <div className="text-center mb-32">
                <h2 className="text-4xl font-bold tracking-tight mb-4">The Verification Engine</h2>
                <p className="text-slate-500 max-w-2xl mx-auto">Watch how physical documents transform into immutable blockchain assets seamlessly.</p>
              </div>

              {/* Demo Animation Container */}
              <div className="relative h-[600px] flex items-center justify-center">
                
                {/* Visual Pipeline */}
                <div className="absolute w-full max-w-4xl flex justify-between items-center px-12">
                  <div className="w-full h-px bg-slate-200 absolute left-0 right-0 top-1/2 -translate-y-1/2 z-0" />
                  
                  <DemoStep icon={<FileText />} label="Original File" delay={0.2} />
                  <DemoStep icon={<Hash />} label="SHA-256 Hash" delay={1.2} />
                  <DemoStep icon={<Link />} label="IPFS Storage" delay={2.2} />
                  <DemoStep icon={<ShieldCheck />} label="Verified Asset" delay={3.2} pulse />
                  
                  {/* Travelling Particle */}
                  <motion.div
                    className="absolute h-2 bg-teal-500 rounded-full z-10"
                    initial={{ left: '5%', width: 0, opacity: 0 }}
                    whileInView={{ left: ['5%', '35%', '65%', '95%'], width: ['0px', '40px', '40px', '0px'], opacity: [0, 1, 1, 0] }}
                    viewport={{ once: false, margin: "-20%" }}
                    transition={{ duration: 4, repeat: Infinity, times: [0, 0.3, 0.6, 1] }}
                    style={{ top: 'calc(50% - 4px)' }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const DemoStep = ({ icon, label, delay, pulse }: any) => {
  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ delay }}
      className="relative z-10 flex flex-col items-center gap-4"
    >
      <div className={`w-20 h-20 rounded-3xl bg-white/90 backdrop-blur-xl border border-white/60 flex items-center justify-center shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] ${pulse ? 'shadow-teal-500/30' : ''}`}>
        {pulse && (
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-3xl bg-teal-400"
          />
        )}
        <div className="relative z-10 text-slate-700">
          {icon}
        </div>
      </div>
      <span className="font-semibold text-sm tracking-wide text-slate-600">{label}</span>
    </motion.div>
  );
};
"""

files = {
    "src/components/3d/InteractiveBlockchain.tsx": interactive_blockchain_code,
    "src/pages/Landing.tsx": landing_code,
}

for path, content in files.items():
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
