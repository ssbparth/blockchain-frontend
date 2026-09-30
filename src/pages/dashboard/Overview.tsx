import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck, FileText, Database, Activity, Loader2 } from 'lucide-react';
import { getAssets, getIdentityStatus, getRole, createIdentity, assignRole } from '../../lib/api';

export const Overview = () => {
  const navigate = useNavigate();
  const [loadingIdentity, setLoadingIdentity] = useState(false);
  const [identityStatus, setIdentityStatus] = useState<any>(null);
  const [role, setRole] = useState<any>(null);
  const [assets, setAssets] = useState<any[]>([]);
  const wallet = '0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266';

  const loadData = async () => {
    try {
      const idRes = await getIdentityStatus(wallet);
      setIdentityStatus(idRes.profile);
    } catch (e) {
      console.error("Identity not found", e);
    }

    try {
      const roleRes = await getRole(wallet);
      setRole(roleRes);
    } catch (e) {
      console.error("Role err", e);
    }

    try {
      const assetsRes = await getAssets(wallet);
      setAssets(assetsRes.assets || []);
    } catch (e) {
      console.error("Assets err", e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateIdentity = async () => { 
    setLoadingIdentity(true); 
  
    try { 
      await createIdentity({ 
        wallet_address: wallet, 
        name: 'Enterprise User', 
        email: 'user@verichain.io' 
      }); 
  
      await loadData(); 
  
    } catch (e: any) { 
      console.error("Identity creation failed:", e);
      console.error("Backend response:", e?.response?.data);
  
      alert(
        e?.response?.data?.detail ||
        "Failed to create identity."
      );
  
    } finally {
      setLoadingIdentity(false); 
    }
  };
  return (
    <div className="grid grid-cols-12 gap-6 h-full">
      
      {/* Left Column (Main Stats & Activity) */}
      <div className="col-span-8 flex flex-col gap-6">
        
        {/* Top Cards Row */}
        <div className="grid grid-cols-2 gap-6">
          <div className="glass-card p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="flex justify-between items-start mb-4 relative z-10">
              <span className="text-sm font-semibold text-slate-500">Identity Status</span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${identityStatus?.is_registered ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                {identityStatus?.is_registered ? 'Verified On-Chain' : 'Unregistered'}
              </span>
            </div>
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-2xl">👤</div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">{identityStatus?.is_registered ? 'Identity Active' : 'Create Identity'}</h3>
                {identityStatus?.is_registered ? (
                  <p className="text-xs text-slate-500 font-mono mt-1 truncate w-48">
                    IPFS: {identityStatus.profile_uri}
                  </p>
                ) : (
                  <button 
                    onClick={handleCreateIdentity}
                    disabled={loadingIdentity}
                    className="mt-2 text-xs font-bold bg-teal-500 text-white px-4 py-1.5 rounded-lg flex items-center gap-2 hover:bg-teal-600 transition-colors"
                  >
                    {loadingIdentity && <Loader2 className="w-3 h-3 animate-spin" />}
                    Register Now
                  </button>
                )}
              </div>
            </div>
            {identityStatus?.is_registered && (
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-emerald-400/10 rounded-full blur-2xl" />
            )}
          </div>
          
          <div className="glass-card p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-sm font-semibold text-slate-500">Current Role</span>
                <span className="text-xs font-bold text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full uppercase tracking-wider">
                  {role?.role || 'Fetching...'}
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-3">
                <div className="w-full h-full bg-gradient-to-r from-indigo-400 to-indigo-500 rounded-full animate-pulse" />
              </div>
              <div className="flex justify-between text-xs font-bold text-slate-400">
                <span>{wallet.substring(0,6)}...{wallet.substring(38)}</span>
                <span>{role?.is_super_admin ? 'Full Access' : 'Standard'}</span>
              </div>
            </div>
            
            {role?.is_super_admin && (
              <div className="mt-4 pt-4 border-t border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 block">Assign Admin Role</span>
                <div className="flex gap-2">
                  <input type="text" placeholder="0x..." id="newAdminWallet" className="glass-input flex-1 px-3 py-1.5 text-xs rounded-lg bg-white/50 border border-slate-200" />
                  <button 
                    onClick={async () => {
                      const w = (document.getElementById('newAdminWallet') as HTMLInputElement).value;
                      if(w) {
                        try { await assignRole({ wallet_address: w, role: 'admin' }); alert('Assigned!'); } 
                        catch(e) { alert('Failed'); }
                      }
                    }}
                    className="bg-indigo-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-indigo-700 transition-colors"
                  >
                    Assign
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Activity Table */}
        <div className="glass-card p-6 flex-1">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg">Recent Blockchain Activity</h3>
            <button 
              onClick={() => navigate('/dashboard/audit')}
              className="text-sm font-semibold text-teal-600 hover:text-teal-700 hover:underline"
            >
              View all
            </button>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-6 text-xs font-bold text-slate-400 uppercase tracking-wider px-2">
              <div className="col-span-2">Action</div>
              <div>Network</div>
              <div>Status</div>
              <div>Asset ID</div>
              <div className="text-right">Details</div>
            </div>
            
            {assets.slice().reverse().slice(0, 5).map((asset, i) => (
              <div 
                key={i} 
                onClick={() => navigate('/dashboard/assets')}
                className="grid grid-cols-6 items-center text-sm font-medium bg-white/40 p-3 rounded-2xl hover:bg-white/80 transition-colors cursor-pointer"
              >
                <div className="col-span-2 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-lg">💎</div>
                  <span className="text-slate-700 truncate max-w-[120px]">Mint: {asset.asset_name}</span>
                </div>
                <div className="text-slate-500">Verichain</div>
                <div>
                  <span className={`px-2 py-1 rounded-md text-[10px] uppercase tracking-wider font-bold ${asset.is_valid ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                    {asset.is_valid ? 'Verified' : 'Revoked'}
                  </span>
                </div>
                <div className="text-slate-400 font-mono">#{asset.id}</div>
                <div className="text-right">
                  <button className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center ml-auto hover:bg-slate-200">
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                  </button>
                </div>
              </div>
            ))}
            {assets.length === 0 && (
              <div className="text-center py-6 text-slate-400 font-medium">No recent activity found.</div>
            )}
          </div>
        </div>

      </div>

      {/* Right Column (Small Widgets & Promo) */}
      <div className="col-span-4 flex flex-col gap-6">
        
        <div className="grid grid-cols-2 gap-4">
          <div 
            onClick={() => navigate('/dashboard/guardians')}
            className="glass-card p-5 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/80 transition-all hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-500 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Security</span>
            <span className="text-xl font-bold mt-1 text-slate-700">Protected</span>
          </div>
          <div 
            onClick={() => navigate('/dashboard/assets')}
            className="glass-card p-5 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/80 transition-all hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mb-3">
              <Database className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Total Assets</span>
            <span className="text-2xl font-bold mt-1 text-slate-700">{assets.length}</span>
          </div>
          <div 
            onClick={() => navigate('/dashboard/documents')}
            className="glass-card p-5 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/80 transition-all hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center mb-3">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Documents</span>
            <span className="text-2xl font-bold mt-1 text-slate-700">0</span>
          </div>
          <div 
            onClick={() => navigate('/dashboard/audit')}
            className="glass-card p-5 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/80 transition-all hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mb-3">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Network</span>
            <span className="text-xl font-bold mt-1 text-slate-700">Online</span>
          </div>
        </div>

        <div className="glass-card bg-gradient-to-br from-teal-600 to-emerald-700 border-none text-white p-6 relative overflow-hidden flex-1 flex flex-col justify-end min-h-[200px] cursor-pointer hover:opacity-90 transition-opacity" onClick={() => navigate('/dashboard/guardians')}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-teal-400/20 rounded-full blur-xl mr-4 mb-4 pointer-events-none" />
          
          <span className="text-xs font-bold text-teal-100 uppercase tracking-wider mb-2 z-10">Social Recovery</span>
          <h3 className="text-2xl font-bold mb-4 leading-tight z-10">Setup Guardians<br/>for security</h3>
          <button className="bg-white text-teal-700 px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-teal-900/20 pointer-events-none w-fit z-10">
            Go to Security Center
          </button>
        </div>

      </div>
    </div>
  );
};

