import os

css_append = '''
@layer utilities {
  .glass-card {
    @apply bg-white/80 backdrop-blur-2xl border border-white/60 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] rounded-3xl;
  }
  .glass-button {
    @apply bg-white/90 backdrop-blur-md border border-white/50 shadow-sm hover:shadow-md transition-all rounded-full font-medium text-slate-700;
  }
  .glass-input {
    @apply bg-white/50 backdrop-blur-md border border-white/40 shadow-inner rounded-2xl focus:bg-white/80 focus:ring-2 focus:ring-blockchain-400 outline-none transition-all;
  }
}
'''

with open('src/index.css', 'a') as f:
    f.write(css_append)

layout_code = '''import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, FileText, Shield, Users, Activity, Settings, Bell, Search } from 'lucide-react';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/dashboard/documents', label: 'Documents', icon: FileText },
  { path: '/dashboard/assets', label: 'Assets', icon: Shield },
  { path: '/dashboard/guardians', label: 'Guardians', icon: Users },
  { path: '/dashboard/audit', label: 'Audit Trail', icon: Activity },
];

export const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden text-slate-800 font-sans" style={{ background: 'linear-gradient(135deg, #e0eaf5 0%, #e8f0f2 100%)' }}>
      
      {/* Sidebar - CoachPro Style */}
      <aside className="w-64 flex flex-col justify-between p-6 m-4 mr-0 rounded-3xl glass-card bg-white/60">
        <div>
          <div className="flex items-center gap-3 mb-10 cursor-pointer px-2" onClick={() => navigate('/')}>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-600 shadow-lg shadow-teal-500/30 flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
            <span className="font-bold tracking-tight text-xl text-slate-800">Verichain</span>
          </div>

          <nav className="space-y-2">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all }
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2">
          <button className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-semibold text-slate-500 hover:bg-white/60 hover:text-slate-800 transition-all">
            <Settings className="w-4 h-4" />
            Settings
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Topbar */}
        <header className="h-24 flex items-center justify-between px-10 pt-4">
          <div>
            <p className="text-sm font-medium text-teal-600 flex items-center gap-2">
              Welcome back, User <span className="text-lg">??</span>
            </p>
            <h1 className="text-3xl font-bold text-slate-800 tracking-tight capitalize">
              {location.pathname.split('/').pop() === 'dashboard' ? 'Dashboard' : location.pathname.split('/').pop() || 'Dashboard'}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full glass-button flex items-center justify-center text-slate-500">
              <Search className="w-4 h-4" />
            </button>
            <button className="w-10 h-10 rounded-full glass-button flex items-center justify-center text-slate-500 relative">
              <Bell className="w-4 h-4" />
              <div className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
            </button>
            <div className="flex items-center gap-3 ml-4 bg-white/60 px-2 py-1.5 rounded-full border border-white/50 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-200 to-slate-300" />
              <span className="text-sm font-semibold pr-4">0x12...5678</span>
            </div>
          </div>
        </header>

        {/* Scrollable View */}
        <div className="flex-1 overflow-y-auto p-10 pt-4 pb-24">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="h-full"
          >
            <Outlet />
          </motion.div>
        </div>
      </main>
    </div>
  );
};
'''

overview_code = '''import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, FileText, Database, Activity } from 'lucide-react';

export const Overview = () => {
  return (
    <div className="grid grid-cols-12 gap-6 h-full">
      
      {/* Left Column (Main Stats & Activity) */}
      <div className="col-span-8 flex flex-col gap-6">
        
        {/* Top Cards Row */}
        <div className="grid grid-cols-2 gap-6">
          <div className="glass-card p-6 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-semibold text-slate-500">Next Action</span>
              <span className="text-xs font-bold text-teal-600 bg-teal-100 px-3 py-1 rounded-full">Pending</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-2xl">??</div>
              <div>
                <h3 className="font-bold text-lg">Verify Property Deed</h3>
                <p className="text-sm text-slate-400">Due in 2 days</p>
              </div>
            </div>
          </div>
          
          <div className="glass-card p-6">
            <div className="flex justify-between items-start mb-6">
              <span className="text-sm font-semibold text-slate-500">Network Status</span>
              <span className="text-xs font-bold text-emerald-600">Online</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-2">
              <div className="w-3/4 h-full bg-gradient-to-r from-teal-400 to-emerald-500 rounded-full" />
            </div>
            <div className="flex justify-between text-xs font-bold text-slate-400">
              <span>Block 14.2M</span>
              <span>12ms ping</span>
            </div>
          </div>
        </div>

        {/* Activity Table (Standings style) */}
        <div className="glass-card p-6 flex-1">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg">Recent Blockchain Activity</h3>
            <button className="text-sm font-semibold text-teal-600 hover:text-teal-700">View all</button>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-6 text-xs font-bold text-slate-400 uppercase tracking-wider px-2">
              <div className="col-span-2">Action</div>
              <div>Network</div>
              <div>Status</div>
              <div>Time</div>
              <div className="text-right">Details</div>
            </div>
            
            {[
              { a: 'Mint Asset', n: 'Verichain Main', s: 'Verified', t: '2m ago', ic: '???' },
              { a: 'Add Guardian', n: 'Recovery Net', s: 'Pending', t: '1h ago', ic: '???' },
              { a: 'Upload Doc', n: 'IPFS Storage', s: 'Verified', t: '5h ago', ic: '??' },
              { a: 'Identity Reg', n: 'Verichain Main', s: 'Verified', t: '1d ago', ic: '??' },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-6 items-center text-sm font-medium bg-white/40 p-3 rounded-2xl hover:bg-white/80 transition-colors cursor-pointer">
                <div className="col-span-2 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center">{row.ic}</div>
                  <span className="text-slate-700">{row.a}</span>
                </div>
                <div className="text-slate-500">{row.n}</div>
                <div>
                  <span className={px-2 py-1 rounded-md text-xs font-bold }>
                    {row.s}
                  </span>
                </div>
                <div className="text-slate-400">{row.t}</div>
                <div className="text-right">
                  <button className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center ml-auto hover:bg-slate-200">
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Right Column (Small Widgets & Promo) */}
      <div className="col-span-4 flex flex-col gap-6">
        
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card p-5 flex flex-col items-center justify-center text-center">
            <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-500 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Security Score</span>
            <span className="text-2xl font-bold mt-1 text-slate-700">98%</span>
          </div>
          <div className="glass-card p-5 flex flex-col items-center justify-center text-center">
            <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mb-3">
              <Database className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Total Assets</span>
            <span className="text-2xl font-bold mt-1 text-slate-700">.2m</span>
          </div>
          <div className="glass-card p-5 flex flex-col items-center justify-center text-center">
            <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center mb-3">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Documents</span>
            <span className="text-2xl font-bold mt-1 text-slate-700">14</span>
          </div>
          <div className="glass-card p-5 flex flex-col items-center justify-center text-center">
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mb-3">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Network</span>
            <span className="text-2xl font-bold mt-1 text-slate-700">Optimum</span>
          </div>
        </div>

        <div className="glass-card bg-gradient-to-br from-teal-600 to-emerald-700 border-none text-white p-6 relative overflow-hidden flex-1 flex flex-col justify-end min-h-[200px]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-teal-400/20 rounded-full blur-xl mr-4 mb-4 pointer-events-none" />
          
          <span className="text-xs font-bold text-teal-100 uppercase tracking-wider mb-2 z-10">Don't forget</span>
          <h3 className="text-2xl font-bold mb-4 leading-tight z-10">Setup Guardians<br/>for recovery</h3>
          <button className="bg-white text-teal-700 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors w-fit z-10 shadow-lg shadow-teal-900/20">
            Go to Security Center
          </button>
        </div>

      </div>
    </div>
  );
};
'''

documents_code = '''import React from 'react';
import { UploadCloud, File, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const Documents = () => {
  return (
    <div className="h-full flex items-center justify-center p-6">
      <div className="glass-card w-full max-w-3xl p-12 text-center relative overflow-hidden">
        {/* Subtle background nodes for blockchain feel */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-teal-400/10 rounded-full blur-xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-indigo-400/10 rounded-full blur-xl pointer-events-none" />

        <div className="w-24 h-24 rounded-3xl bg-white shadow-xl mx-auto flex items-center justify-center mb-8 relative z-10">
          <UploadCloud className="w-10 h-10 text-teal-500" />
        </div>
        
        <h2 className="text-3xl font-bold text-slate-800 mb-3 relative z-10">Upload a Document</h2>
        <p className="text-slate-500 mb-10 relative z-10">Drag and drop your file here, or click to browse.<br/>It will be hashed, stored on IPFS, and verified on-chain.</p>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="border-2 border-dashed border-teal-200 bg-white/50 rounded-3xl p-16 cursor-pointer hover:bg-white/80 hover:border-teal-400 transition-all relative z-10"
        >
          <div className="flex flex-col items-center gap-4">
            <File className="w-12 h-12 text-teal-300" />
            <span className="font-semibold text-slate-600">Select file to upload</span>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider bg-slate-100 px-3 py-1 rounded-lg">PDF, PNG, JPG up to 10MB</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
'''

assets_code = '''import React from 'react';
import { Settings2, Zap, Shield, Paperclip, CheckCircle } from 'lucide-react';

export const Assets = () => {
  return (
    <div className="h-full flex flex-col">
      <div className="glass-card flex-1 p-8 relative overflow-hidden flex flex-col md:flex-row gap-12 items-center">
        
        {/* Asset Visual Placeholder (Volvo style layout) */}
        <div className="flex-1 relative w-full h-full min-h-[300px] flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-100 to-transparent rounded-3xl -z-10" />
          <div className="w-64 h-64 rounded-full bg-white/50 blur-3xl absolute -z-10 mix-blend-multiply" />
          
          <div className="text-center space-y-4">
             <div className="w-48 h-48 mx-auto bg-gradient-to-br from-teal-400 to-emerald-400 rounded-[2rem] shadow-2xl shadow-teal-500/20 flex items-center justify-center transform rotate-3 hover:rotate-0 transition-all duration-500 cursor-pointer">
                <span className="text-6xl text-white">??</span>
             </div>
             <div className="glass-card px-4 py-2 inline-block">
               <span className="text-xs font-bold text-emerald-600 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                 VERIFIED ASSET
               </span>
             </div>
          </div>
        </div>

        {/* Floating Tool Panels */}
        <div className="w-full md:w-96 flex flex-col gap-6 relative z-10">
          
          <div className="glass-card p-6 shadow-xl shadow-slate-200/50">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">Property Deed #402</h3>
              <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200">
                <Settings2 className="w-4 h-4" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-white/60 p-3 rounded-2xl flex flex-col gap-1 hover:bg-white transition-colors cursor-pointer">
                 <Shield className="w-4 h-4 text-teal-600 mb-1" />
                 <span className="text-[10px] uppercase font-bold text-slate-400">Status</span>
                 <span className="text-sm font-semibold">On-chain</span>
               </div>
               <div className="bg-white/60 p-3 rounded-2xl flex flex-col gap-1 hover:bg-white transition-colors cursor-pointer">
                 <Zap className="w-4 h-4 text-amber-500 mb-1" />
                 <span className="text-[10px] uppercase font-bold text-slate-400">Value</span>
                 <span className="text-sm font-semibold">Est. </span>
               </div>
               <div className="bg-white/60 p-3 rounded-2xl flex flex-col gap-1 hover:bg-white transition-colors cursor-pointer">
                 <Paperclip className="w-4 h-4 text-indigo-500 mb-1" />
                 <span className="text-[10px] uppercase font-bold text-slate-400">IPFS File</span>
                 <span className="text-sm font-semibold truncate">QmYwAP...x1A</span>
               </div>
               <div className="bg-white/60 p-3 rounded-2xl flex flex-col gap-1 hover:bg-white transition-colors cursor-pointer">
                 <CheckCircle className="w-4 h-4 text-emerald-500 mb-1" />
                 <span className="text-[10px] uppercase font-bold text-slate-400">Ownership</span>
                 <span className="text-sm font-semibold">Verified</span>
               </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-200/50">
              <span className="text-xs font-bold text-slate-500 mb-3 block">Transfer this asset</span>
              <div className="flex gap-2">
                <input type="text" placeholder="0x..." className="glass-input flex-1 px-4 py-2 text-sm" />
                <button className="bg-teal-500 text-white px-4 py-2 rounded-2xl text-sm font-bold shadow-md shadow-teal-500/20 hover:bg-teal-600 transition-colors">
                  Send
                </button>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};
'''

guardians_code = '''import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

export const Guardians = () => {
  return (
    <div className="h-full flex flex-col gap-6">
      
      <div className="glass-card p-6 flex justify-between items-center bg-white/70">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Social Recovery Status</h2>
          <p className="text-sm text-slate-500">N-of-M verification for wallet recovery</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white px-4 py-2 rounded-xl flex flex-col items-center justify-center shadow-sm">
            <span className="text-2xl font-bold text-teal-600">3</span>
            <span className="text-[10px] uppercase font-bold text-slate-400">Required</span>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl flex flex-col items-center justify-center shadow-sm">
            <span className="text-2xl font-bold text-slate-800">5</span>
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Guardians</span>
          </div>
        </div>
      </div>

      <div className="glass-card flex-1 p-8 relative flex items-center justify-center overflow-hidden">
        {/* Node Graph Concept */}
        <div className="relative w-full max-w-2xl aspect-video">
          {/* Center Identity Node */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-3xl shadow-xl shadow-teal-500/30 flex items-center justify-center text-white font-bold">
              YOU
            </div>
          </div>
          
          {/* Guardian Nodes */}
          {[
            { angle: 0, status: 'active', name: 'Cold Wallet' },
            { angle: 72, status: 'active', name: 'Wife' },
            { angle: 144, status: 'pending', name: 'Lawyer' },
            { angle: 216, status: 'active', name: 'Brother' },
            { angle: 288, status: 'pending', name: 'Hardware Key' }
          ].map((g, i) => {
            const rad = (g.angle * Math.PI) / 180;
            const radius = 160; // distance
            const top = calc(50% + px);
            const left = calc(50% + px);
            
            return (
              <React.Fragment key={i}>
                {/* SVG Connection Line */}
                <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none">
                  <line 
                    x1="50%" y1="50%" 
                    x2={left} y2={top} 
                    stroke={g.status === 'active' ? '#14b8a6' : '#cbd5e1'} 
                    strokeWidth="2" 
                    strokeDasharray={g.status === 'pending' ? '4 4' : 'none'}
                    opacity={0.5}
                  />
                </svg>
                
                {/* Node */}
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-2"
                  style={{ top, left }}
                >
                  <div className={w-14 h-14 rounded-full flex items-center justify-center shadow-lg bg-white border-4 }>
                    ???
                  </div>
                  <span className="text-xs font-bold bg-white/80 px-2 py-1 rounded-md shadow-sm text-slate-600">{g.name}</span>
                </motion.div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
'''

audit_code = '''import React from 'react';
import { Activity, Hash, CheckCircle2 } from 'lucide-react';

export const Audit = () => {
  return (
    <div className="h-full flex flex-col gap-6">
      <div className="glass-card p-6 bg-white/70">
        <h2 className="text-xl font-bold text-slate-800">Immutable Audit Trail</h2>
        <p className="text-sm text-slate-500">Every action recorded permanently on-chain</p>
      </div>

      <div className="glass-card flex-1 p-8 overflow-y-auto">
        <div className="max-w-2xl mx-auto space-y-8 relative">
          
          {/* Vertical line */}
          <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-slate-200 z-0" />

          {[
            { title: "Document Verified", hash: "0x8f...1b9", time: "Today, 10:25 AM", color: "text-teal-500", bg: "bg-teal-100" },
            { title: "Asset Minted", hash: "0x3a...9c2", time: "Yesterday, 2:15 PM", color: "text-indigo-500", bg: "bg-indigo-100" },
            { title: "Identity Registered", hash: "0x12...567", time: "Oct 12, 09:00 AM", color: "text-emerald-500", bg: "bg-emerald-100" },
            { title: "Wallet Connected", hash: "-", time: "Oct 12, 08:55 AM", color: "text-slate-500", bg: "bg-slate-100" },
          ].map((event, i) => (
            <div key={i} className="relative z-10 flex gap-6 items-start">
              <div className={w-14 h-14 rounded-full  border-4 border-white shadow-sm flex items-center justify-center shrink-0}>
                <CheckCircle2 className={w-6 h-6 } />
              </div>
              <div className="flex-1 bg-white/60 p-5 rounded-2xl shadow-sm hover:bg-white transition-colors cursor-pointer border border-white">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-800">{event.title}</h3>
                  <span className="text-xs font-bold text-slate-400">{event.time}</span>
                </div>
                <div className="flex items-center gap-2 mt-3 bg-slate-50 px-3 py-2 rounded-lg w-fit border border-slate-100">
                  <Hash className="w-3 h-3 text-slate-400" />
                  <span className="text-xs font-mono text-slate-600">{event.hash}</span>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};
'''

app_code = '''import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import { DashboardLayout } from './pages/dashboard/Layout';
import { Overview } from './pages/dashboard/Overview';
import { Documents } from './pages/dashboard/Documents';
import { Assets } from './pages/dashboard/Assets';
import { Guardians } from './pages/dashboard/Guardians';
import { Audit } from './pages/dashboard/Audit';
import { FloatingAssistant } from './components/ai/FloatingAssistant';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="documents" element={<Documents />} />
          <Route path="assets" element={<Assets />} />
          <Route path="guardians" element={<Guardians />} />
          <Route path="audit" element={<Audit />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <FloatingAssistant />
    </BrowserRouter>
  );
}

export default App;
'''

files = {
    "src/pages/dashboard/Layout.tsx": layout_code,
    "src/pages/dashboard/Overview.tsx": overview_code,
    "src/pages/dashboard/Documents.tsx": documents_code,
    "src/pages/dashboard/Assets.tsx": assets_code,
    "src/pages/dashboard/Guardians.tsx": guardians_code,
    "src/pages/dashboard/Audit.tsx": audit_code,
    "src/App.tsx": app_code
}

for path, content in files.items():
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(content)
