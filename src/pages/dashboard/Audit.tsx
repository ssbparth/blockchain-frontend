import React, { useState, useEffect } from 'react';
import { ShieldCheck, Network, Lock, FileText, Loader2 } from 'lucide-react';
import { getAuditLogs } from '../../lib/api';

export const Audit = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await getAuditLogs();
        setLogs(data.logs || []);
      } catch (error) {
        console.error("Failed to fetch logs", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const getIcon = (action: string) => {
    if (action.includes('Identity')) return <ShieldCheck className="w-5 h-5 text-indigo-500" />;
    if (action.includes('Asset')) return <FileText className="w-5 h-5 text-amber-500" />;
    if (action.includes('Guardian')) return <Network className="w-5 h-5 text-teal-500" />;
    return <Lock className="w-5 h-5 text-slate-500" />;
  };

  return (
    <div className="h-full flex flex-col gap-6 p-6">
      <div className="flex justify-between items-center bg-white/60 p-6 rounded-3xl border border-white/50 backdrop-blur-sm shadow-sm">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Immutable Audit Trail</h2>
          <p className="text-sm text-slate-500 font-medium mt-1">All events are permanently recorded on the blockchain.</p>
        </div>
        <div className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" />
          Cryptographically Verified
        </div>
      </div>

      <div className="glass-card flex-1 p-8 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="w-8 h-8 animate-spin text-teal-500" />
          </div>
        ) : (
          <div className="relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent space-y-8">
            {logs.length === 0 && (
              <p className="text-center text-slate-400 font-medium py-10">No events logged on-chain yet.</p>
            )}
            {logs.slice().reverse().map((log, i) => (
              <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-white shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  {getIcon(log.action)}
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl bg-white/60 shadow-sm border border-white hover:bg-white transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-xs font-bold text-indigo-500 uppercase tracking-wider">{log.action}</div>
                    <div className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-md">
                      {new Date(Number(log.timestamp) * 1000).toLocaleString()}
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-slate-700 mb-2">{log.details}</div>
                  <div className="text-[10px] font-mono text-slate-400 truncate">
                    Actor: {log.actor}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
