import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrganicNetwork } from '../../components/3d/OrganicNetwork';
import { LayoutDashboard, FileText, Shield, Users, Activity, Settings, Bell, Search, Bot } from 'lucide-react';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/dashboard/documents', label: 'Documents', icon: FileText },
  { path: '/dashboard/assets', label: 'Assets', icon: Shield },
  { path: '/dashboard/guardians', label: 'Guardians', icon: Users },
  { path: '/dashboard/audit', label: 'Audit Trail', icon: Activity },
  { path: '/dashboard/ai', label: 'AI Assistant', icon: Bot },
];

export const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden text-slate-800 font-sans relative bg-white">
      
      {/* 3D Organic Network Base - FIXED in background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[10, 20, 10]} intensity={1.5} />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#14b8a6" />
          <OrganicNetwork onIntroComplete={() => {}} />
        </Canvas>
        
        {/* Lighter gradient overlay so dashboard UI remains ultra readable */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-white/80 to-slate-50/90" />
      </div>

      <div className="flex w-full h-full relative z-10 pointer-events-auto">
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
                    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all ${
                      isActive 
                        ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-md shadow-teal-500/20' 
                        : 'text-slate-500 hover:bg-white/60 hover:text-slate-800'
                    }`}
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
                Welcome back, User <span className="text-lg">👋</span>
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
              <div className="flex items-center gap-3 ml-4 bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-100 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold">DA</div>
                <div className="flex flex-col pr-2">
                  <span className="text-xs font-bold text-indigo-700 leading-tight">DEMO ADMIN</span>
                  <span className="text-[10px] text-indigo-400 font-mono leading-tight">0xf39F...2266</span>
                </div>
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
    </div>
  );
};
