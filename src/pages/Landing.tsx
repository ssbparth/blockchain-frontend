import React, { useState } from 'react';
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
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-8 max-w-7xl mx-auto transition-opacity duration-1000 pointer-events-auto" style={{ opacity: introComplete ? 1 : 0 }}>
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
        <section className="h-screen flex flex-col items-center justify-center px-8">
          <AnimatePresence>
            {introComplete && (
              <motion.div
                initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-3xl mx-auto text-center relative z-10 pointer-events-auto"
              >
                <div className="relative inline-block mb-6">
                  <div className="absolute inset-0 bg-white/40 blur-3xl -z-10 rounded-full" />
                  <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[1.05] text-slate-900 drop-shadow-sm">
                    Your identity.<br/>
                    Your assets.<br/>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-indigo-600">Verified on-chain.</span>
                  </h1>
                </div>
                
                <p className="text-xl text-slate-700 mb-10 max-w-2xl mx-auto font-semibold leading-relaxed bg-white/40 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white/50 shadow-sm">
                  A trusted digital identity and asset verification layer powered by blockchain and IPFS.
                </p>

                <div className="flex justify-center gap-4">
                  <button onClick={() => navigate('/dashboard')} className="group flex items-center gap-2 px-8 py-4 rounded-full bg-slate-900 text-white font-bold shadow-xl shadow-slate-900/20 hover:shadow-2xl hover:-translate-y-0.5 transition-all">
                    Launch App <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button onClick={() => window.scrollBy({ top: window.innerHeight, behavior: 'smooth' })} className="px-8 py-4 rounded-full bg-white text-slate-900 font-bold shadow-lg shadow-slate-200 hover:shadow-xl hover:-translate-y-0.5 transition-all border border-slate-100">
                    Learn More &darr;
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Section 2: Identity & Documents */}
        <section className="h-screen flex items-center justify-start px-8 max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            className="glass-card p-12 max-w-lg bg-white/70 backdrop-blur-2xl border border-white shadow-2xl pointer-events-auto"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6 shadow-sm">
              <FileText className="w-6 h-6" />
            </div>
            <h2 className="text-4xl font-bold mb-4 text-slate-900 tracking-tight">Immutable Documents</h2>
            <p className="text-slate-600 text-lg font-medium leading-relaxed">Every document is hashed and stored securely on IPFS. The blockchain ensures your digital assets can never be altered or forged.</p>
          </motion.div>
        </section>

        {/* Section 3: Guardians */}
        <section className="h-screen flex items-center justify-end px-8 max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            className="glass-card p-12 max-w-lg bg-white/70 backdrop-blur-2xl border border-white shadow-2xl pointer-events-auto"
          >
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-600 flex items-center justify-center mb-6 shadow-sm">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-4xl font-bold mb-4 text-slate-900 tracking-tight">N-of-M Social Recovery</h2>
            <p className="text-slate-600 text-lg font-medium leading-relaxed">Lose your keys? No problem. Verichain's guardian system allows trusted nodes to recover your verified identity seamlessly without centralized intermediaries.</p>
          </motion.div>
        </section>

        {/* Section 4: Final CTA */}
        <section className="h-[50vh] flex items-center justify-center px-8 pb-32">
          <div className="text-center pointer-events-auto">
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

