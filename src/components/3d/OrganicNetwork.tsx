import React, { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, Edges, Line } from '@react-three/drei';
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
      id: `bg_${i}`,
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
        <Html center position={[0, -0.8, 0]} className={`transition-opacity duration-300 pointer-events-none ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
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
  const introFired = useRef(false);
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
    }
    if (introTime > 4 && !introFired.current) {
      introFired.current = true;
      onIntroComplete();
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
            key={`edge_${i}`}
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
          key={`pkt_${i}`} 
          start={route.start} 
          end={route.end} 
          delay={route.delay} 
          speed={0.5 + Math.random() * 0.5}
        />
      ))}
    </group>
  );
};
