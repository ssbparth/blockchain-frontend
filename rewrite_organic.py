import os

organic_network_code = """import React, { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, Edges } from '@react-three/drei';
import * as THREE from 'three';

// Define Key Semantic Nodes representing the platform's core concepts
// Asymmetrically distributed, leaving [0,0,0] relatively clear for hero text.
const KEY_NODES = [
  { id: 'identity', label: 'IDENTITY', pos: new THREE.Vector3(-6, 3, 2), color: '#06b6d4' },
  { id: 'document', label: 'DOCUMENT', pos: new THREE.Vector3(-5, -4, 0), color: '#8b5cf6' },
  { id: 'ipfs', label: 'IPFS', pos: new THREE.Vector3(5, 4, -2), color: '#6366f1' },
  { id: 'asset', label: 'ASSET', pos: new THREE.Vector3(7, -2, 1), color: '#10b981' },
  { id: 'verify', label: 'VERIFY', pos: new THREE.Vector3(4, -8, -1), color: '#0ea5e9' },
  { id: 'guardian', label: 'GUARDIAN', pos: new THREE.Vector3(-7, -12, -3), color: '#f59e0b' },
  { id: 'audit', label: 'AUDIT', pos: new THREE.Vector3(6, -18, 0), color: '#3b82f6' }
];

// Generate an organic field of background infrastructure nodes
const generateNodes = () => {
  const nodes = [...KEY_NODES];
  const count = 120;
  for (let i = 0; i < count; i++) {
    // Spread across a large vertical volume
    const x = (Math.random() - 0.5) * 24;
    const y = 8 - Math.random() * 35; // from Y=8 down to Y=-27
    const z = (Math.random() - 0.5) * 10 - 2;
    
    // Keep the absolute center (Hero Text area) somewhat clear
    if (Math.abs(x) < 4 && Math.abs(y) < 4 && z > -3) continue;

    nodes.push({
      id: g_,
      label: '',
      pos: new THREE.Vector3(x, y, z),
      color: '#94a3b8'
    });
  }
  return nodes;
};

// Represents a data packet moving along a connection
const DataPacket = ({ start, end, delay, speed, activeColor }: any) => {
  const ref = useRef<THREE.Mesh>(null);
  const [progress, setProgress] = useState(-delay);

  useFrame((state, delta) => {
    if (!ref.current) return;
    
    let p = progress + delta * speed;
    if (p > 1.2) p = -Math.random(); // Loop with random delay
    setProgress(p);

    if (p >= 0 && p <= 1) {
      ref.current.visible = true;
      ref.current.position.lerpVectors(start, end, p);
    } else {
      ref.current.visible = false;
    }
  });

  return (
    <mesh ref={ref} visible={false}>
      <sphereGeometry args={[0.06, 8, 8]} />
      <meshBasicMaterial color={activeColor || "#06b6d4"} />
    </mesh>
  );
};

const GlassBlock = ({ node, isKey, hoveredNode, setHoveredNode, introTime }: any) => {
  const ref = useRef<THREE.Group>(null);
  const [scale, setScale] = useState(0);
  const isHovered = hoveredNode === node.id;
  
  // Organic entrance delay based on distance from center
  const delay = useMemo(() => node.pos.length() * 0.1, [node.pos]);

  useFrame((state, delta) => {
    // Cinematic intro animation
    if (introTime > delay) {
      const targetScale = isHovered ? 1.3 : 1;
      setScale(THREE.MathUtils.lerp(scale, targetScale, delta * 5));
    }

    if (ref.current) {
      ref.current.scale.setScalar(scale);
      // Continuous subtle organic floating
      ref.current.position.y = node.pos.y + Math.sin(state.clock.elapsedTime * 0.5 + node.pos.x) * 0.1;
      // Gently rotate Key blocks
      if (isKey) {
        ref.current.rotation.y += delta * 0.2;
        ref.current.rotation.x += delta * 0.1;
      }
    }
  });

  const size = isKey ? 0.6 : 0.25;

  return (
    <group 
      ref={ref} 
      position={node.pos}
      onPointerOver={(e) => { e.stopPropagation(); isKey && setHoveredNode(node.id); }}
      onPointerOut={() => isKey && setHoveredNode(null)}
    >
      <mesh>
        <boxGeometry args={[size, size, size]} />
        <meshPhysicalMaterial 
          color={isHovered ? node.color : "#ffffff"}
          transmission={0.95}
          transparent
          opacity={1}
          roughness={0.05}
          ior={1.4}
          thickness={0.5}
        />
        <Edges 
          scale={1.01} 
          threshold={15} // Thin borders
          color={isKey ? node.color : (isHovered ? "#06b6d4" : "#cbd5e1")} 
        />
      </mesh>
      
      {/* Subtle connection point */}
      <mesh position={[0, size/2 + 0.05, 0]}>
        <sphereGeometry args={[0.03]} />
        <meshBasicMaterial color={isKey ? node.color : "#94a3b8"} />
      </mesh>

      {isKey && (
        <Html center position={[0, -0.8, 0]} className={	ransition-opacity duration-300 pointer-events-none }>
          <div className="glass-card px-3 py-1.5 flex flex-col items-center border border-white/60 shadow-xl bg-white/70 backdrop-blur-xl rounded-lg">
            <span className="text-[10px] font-bold tracking-widest text-slate-800">{node.label}</span>
          </div>
        </Html>
      )}
    </group>
  );
};

export const OrganicNetwork = ({ onIntroComplete }: { onIntroComplete: () => void }) => {
  const { camera, mouse } = useThree();
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [introTime, setIntroTime] = useState(0);
  const groupRef = useRef<THREE.Group>(null);

  // Generate nodes once
  const nodes = useMemo(() => generateNodes(), []);

  // Compute edges dynamically based on distance to form the web
  const { edges, packetRoutes } = useMemo(() => {
    const lines = [];
    const routes = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = nodes[i].pos.distanceTo(nodes[j].pos);
        // Connect nodes that are close, but occasional long connections
        if (dist < 4 || (dist < 8 && Math.random() > 0.95)) {
          lines.push({ start: nodes[i], end: nodes[j] });
          // Add data packets to some routes
          if (Math.random() > 0.6) {
            routes.push({ start: nodes[i].pos, end: nodes[j].pos, delay: Math.random() * 5 });
            routes.push({ start: nodes[j].pos, end: nodes[i].pos, delay: Math.random() * 5 });
          }
        }
      }
    }
    return { edges: lines, packetRoutes: routes };
  }, [nodes]);

  useFrame((state, delta) => {
    // Progress intro sequence
    if (introTime < 10) {
      setIntroTime(t => t + delta);
      if (introTime > 4 && introTime - delta <= 4) {
        onIntroComplete();
      }
    }

    if (groupRef.current) {
      // Mouse Parallax - Organic shift
      const targetX = mouse.x * 1.5;
      const targetY = mouse.y * 1.5;
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, delta * 2);
      
      // Scroll handling - Traverse the network vertically
      const scrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const scrollProgress = maxScroll > 0 ? scrollY / maxScroll : 0;
      
      // The network spans down to Y=-25. We shift the camera down as we scroll.
      const targetCameraY = -(scrollProgress * 22);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCameraY, delta * 4);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Network Edges */}
      {edges.map((edge, i) => {
        const isHoveredEdge = hoveredNode === edge.start.id || hoveredNode === edge.end.id;
        const color = isHoveredEdge ? "#06b6d4" : "#e2e8f0";
        return (
          <Line
            key={edge_}
            points={[edge.start.pos, edge.end.pos]}
            color={color}
            lineWidth={isHoveredEdge ? 2 : 1}
            transparent
            opacity={isHoveredEdge ? 0.6 : (introTime > 2 ? 0.2 : 0)}
          />
        );
      })}

      {/* Glass Nodes */}
      {nodes.map(node => (
        <GlassBlock 
          key={node.id} 
          node={node} 
          isKey={node.label !== ''} 
          hoveredNode={hoveredNode}
          setHoveredNode={setHoveredNode}
          introTime={introTime}
        />
      ))}

      {/* Active Data Flow */}
      {introTime > 3 && packetRoutes.map((route, i) => (
        <DataPacket 
          key={pkt_} 
          start={route.start} 
          end={route.end} 
          delay={route.delay} 
          speed={0.5 + Math.random() * 0.5}
        />
      ))}
    </group>
  );
};
"""

landing_code = """import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrganicNetwork } from '../components/3d/OrganicNetwork';
import { ArrowRight, FileText, ShieldCheck, Database, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <div className="bg-transparent relative font-sans text-slate-900" style={{ height: '350vh' }}>
      
      {/* 3D Organic Network Base - FIXED in background */}
      <div className="fixed inset-0 z-0 bg-white">
        <Canvas camera={{ position: [0, 0, 12], fov: 50 }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 20, 10]} intensity={1.5} />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#14b8a6" />
          <OrganicNetwork onIntroComplete={() => setIntroComplete(true)} />
        </Canvas>
        
        {/* Subtle radial gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-slate-50/80 pointer-events-none" />
      </div>

      {/* Foreground Scrollable Content */}
      <div className="absolute top-0 left-0 right-0 z-10 w-full pointer-events-none">
        
        {/* Navbar */}
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-8 max-w-7xl mx-auto pointer-events-auto transition-opacity duration-1000" style={{ opacity: introComplete ? 1 : 0 }}>
          <div className="text-2xl font-bold tracking-tighter text-slate-900 flex items-center gap-2">
            <div className="w-5 h-5 rounded-lg bg-teal-500 shadow-[0_0_15px_rgba(20,184,166,0.5)] flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
            VERICHAIN
          </div>
          <div className="flex gap-4">
            <button onClick={() => navigate('/dashboard')} className="px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-50 transition-colors bg-white/70 backdrop-blur-md shadow-sm border border-slate-200/50">
              Sign In
            </button>
            <button onClick={() => navigate('/dashboard')} className="px-6 py-2.5 rounded-full bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-colors shadow-xl shadow-slate-900/20">
              Launch App
            </button>
          </div>
        </nav>

        {/* Section 1: Hero */}
        <section className="h-screen flex flex-col items-center justify-center px-8 pointer-events-auto">
          <AnimatePresence>
            {introComplete && (
              <motion.div
                initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-3xl mx-auto text-center relative z-10"
              >
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[1.05] text-slate-900 mb-6 drop-shadow-sm">
                  Your identity.<br/>
                  Your assets.<br/>
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-500">Verified on-chain.</span>
                </h1>
                
                <p className="text-xl text-slate-600 mb-10 max-w-xl mx-auto font-medium">
                  The enterprise standard for digital identity, document tokenization, and secure social recovery.
                </p>

                <div className="flex justify-center gap-6">
                  <button className="group flex items-center gap-2 px-8 py-4 rounded-full bg-slate-900 text-white font-bold shadow-xl shadow-slate-900/20 hover:shadow-2xl hover:-translate-y-0.5 transition-all">
                    Explore Network ?
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Section 2: Identity & Documents (Appears as you scroll down through the network) */}
        <section className="h-screen flex items-center justify-start px-8 max-w-7xl mx-auto pointer-events-auto">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            className="glass-card p-12 max-w-lg bg-white/70 backdrop-blur-2xl border border-white shadow-2xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6 shadow-sm">
              <FileText className="w-6 h-6" />
            </div>
            <h2 className="text-4xl font-bold mb-4 text-slate-900 tracking-tight">Immutable Documents</h2>
            <p className="text-slate-600 text-lg font-medium leading-relaxed">Every document is hashed and stored securely on IPFS. The blockchain ensures your digital assets can never be altered or forged.</p>
          </motion.div>
        </section>

        {/* Section 3: Guardians */}
        <section className="h-screen flex items-center justify-end px-8 max-w-7xl mx-auto pointer-events-auto">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            className="glass-card p-12 max-w-lg bg-white/70 backdrop-blur-2xl border border-white shadow-2xl"
          >
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center mb-6 shadow-sm">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-4xl font-bold mb-4 text-slate-900 tracking-tight">N-of-M Social Recovery</h2>
            <p className="text-slate-600 text-lg font-medium leading-relaxed">Lose your keys? No problem. Verichain's guardian system allows trusted nodes to recover your verified identity seamlessly without centralized intermediaries.</p>
          </motion.div>
        </section>

        {/* Section 4: Final CTA */}
        <section className="h-[50vh] flex items-center justify-center px-8 pointer-events-auto pb-32">
          <div className="text-center">
            <h2 className="text-5xl font-bold mb-8 text-slate-900 tracking-tight">Ready to enter the chain?</h2>
            <button onClick={() => navigate('/dashboard')} className="group flex items-center gap-3 px-10 py-5 rounded-full bg-slate-900 text-white font-bold text-lg hover:shadow-2xl hover:-translate-y-1 transition-all mx-auto shadow-xl shadow-slate-900/20">
              Launch Dashboard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
"""

files = {
    "src/components/3d/OrganicNetwork.tsx": organic_network_code,
    "src/pages/Landing.tsx": landing_code,
}

for path, content in files.items():
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
