import React, { useState, useEffect } from 'react';
import { Network, ShieldAlert, Plus, ShieldCheck, Loader2 } from 'lucide-react';
import { getGuardians, addGuardian, logAudit } from '../../lib/api';

export const Guardians = () => {
  const [guardians, setGuardians] = useState<string[]>([]);
  const [threshold, setThreshold] = useState(0);
  const [newGuardian, setNewGuardian] = useState('');
  const [loading, setLoading] = useState(false);
  const wallet = '0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266';

  const loadData = async () => {
    try {
      const data = await getGuardians(wallet);
      setGuardians(data.guardians || []);
      setThreshold(data.threshold || 0);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddGuardian = async () => {
    if (!newGuardian || newGuardian.length !== 42) {
      alert("Please enter a valid 42-character Ethereum address.");
      return;
    }
    setLoading(true);
    try {
      await addGuardian(newGuardian);
      await logAudit({ action: 'Add Guardian', details: `Added ${newGuardian.substring(0,6)}...` });
      setNewGuardian('');
      await loadData();
    } catch (e) {
      alert("Failed to add guardian. Identity might not be registered.");
    }
    setLoading(false);
  };

  return (
    <div className="h-full flex flex-col md:flex-row gap-6">
      
      {/* Node Visualization */}
      <div className="flex-1 glass-card p-10 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-transparent -z-10" />
        
        <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
          {/* Main User Node */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 shadow-2xl shadow-teal-500/40 flex items-center justify-center text-white z-20 relative">
            <ShieldCheck className="w-10 h-10" />
            <div className="absolute -bottom-8 whitespace-nowrap text-xs font-bold text-slate-500 bg-white px-3 py-1 rounded-full shadow-sm">
              Your Identity
            </div>
          </div>

          {/* Orbiting Guardian Nodes */}
          {guardians.map((g, i) => {
            const angle = (i * (360 / Math.max(guardians.length, 1))) * (Math.PI / 180);
            const radius = 120;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            return (
              <React.Fragment key={i}>
                <svg className="absolute inset-0 w-full h-full -z-10 overflow-visible pointer-events-none">
                  <line 
                    x1="50%" y1="50%" 
                    x2={`calc(50% + ${x}px)`} y2={`calc(50% + ${y}px)`} 
                    stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" 
                    className="opacity-50"
                  />
                </svg>
                <div 
                  className="absolute w-14 h-14 rounded-full bg-white shadow-xl flex items-center justify-center border-4 border-slate-50 z-10"
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                >
                  <Network className="w-5 h-5 text-indigo-500" />
                  <div className="absolute -bottom-6 whitespace-nowrap text-[10px] font-bold text-slate-400">
                    {g.substring(0,6)}...{g.substring(38)}
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="w-full md:w-96 flex flex-col gap-6">
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <ShieldAlert className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-lg">Social Recovery</h3>
          </div>
          <p className="text-sm text-slate-500 mb-6">Assign trusted wallets as guardians. If you lose access, {threshold} of your {guardians.length} guardians can approve a recovery request to move your identity to a new wallet.</p>
          
          <div className="bg-slate-50 rounded-2xl p-4 flex justify-between items-center mb-6 border border-slate-100">
            <span className="text-sm font-bold text-slate-600">Recovery Threshold</span>
            <span className="text-lg font-black text-indigo-600">{threshold} / {guardians.length}</span>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Add New Guardian</h4>
            <input 
              type="text" 
              placeholder="0x..." 
              value={newGuardian}
              onChange={e => setNewGuardian(e.target.value)}
              className="glass-input w-full px-4 py-3 text-sm" 
            />
            <button 
              onClick={handleAddGuardian}
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              Register Guardian
            </button>
          </div>
        </div>

        <div className="glass-card p-6 flex-1">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Active Guardians</h4>
          <div className="space-y-3 max-h-48 overflow-y-auto">
            {guardians.length === 0 && (
              <p className="text-sm text-slate-400 text-center py-4">No guardians assigned yet.</p>
            )}
            {guardians.map((g, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white/60 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
                    <Network className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 font-mono">{g.substring(0,8)}...{g.substring(36)}</span>
                </div>
                <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-md">Active</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};
