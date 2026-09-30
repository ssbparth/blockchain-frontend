import React, { useState } from 'react';
import { UploadCloud, File, CheckCircle2, Loader2, Lock, ShieldCheck, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Documents = () => {
  const [file, setFile] = useState<File | null>(null);
  const [hash, setHash] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'hashing' | 'verified'>('idle');

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = async (selectedFile: File) => {
    setFile(selectedFile);
    setStatus('hashing');
    
    try {
      // Real client-side SHA-256 hashing
      const arrayBuffer = await selectedFile.arrayBuffer();
      const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      
      // Simulate slight network delay for IPFS/Blockchain check
      setTimeout(() => {
        setHash(hashHex);
        setStatus('verified');
      }, 1500);
    } catch (err) {
      console.error(err);
      setStatus('idle');
    }
  };

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 p-6">
      <div className="flex-1 glass-card p-12 text-center relative overflow-hidden flex flex-col justify-center items-center">
        <div className="absolute top-10 left-10 w-20 h-20 bg-teal-400/10 rounded-full blur-xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-indigo-400/10 rounded-full blur-xl pointer-events-none" />

        <div className="w-20 h-20 rounded-3xl bg-white shadow-xl mx-auto flex items-center justify-center mb-6 relative z-10">
          <UploadCloud className="w-8 h-8 text-teal-500" />
        </div>
        
        <h2 className="text-2xl font-bold text-slate-800 mb-2 relative z-10">Verify Document</h2>
        <p className="text-slate-500 mb-8 relative z-10 text-sm max-w-sm mx-auto">
          Drag and drop a file to generate its cryptographic hash and check its verification status on-chain.
        </p>

        <label 
          onDragOver={e => e.preventDefault()}
          onDrop={handleDrop}
          className="border-2 border-dashed border-teal-200 bg-white/50 rounded-3xl p-12 cursor-pointer hover:bg-white/80 hover:border-teal-400 transition-all relative z-10 w-full max-w-md block"
        >
          <input type="file" className="hidden" onChange={handleChange} />
          <div className="flex flex-col items-center gap-3">
            <File className="w-10 h-10 text-teal-300" />
            <span className="font-semibold text-slate-600">Select file to verify</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-100 px-3 py-1 rounded-lg">All formats supported</span>
          </div>
        </label>
      </div>

      <div className="w-full md:w-96 glass-card p-8 flex flex-col relative overflow-hidden">
        <h3 className="font-bold text-lg mb-6">Verification Trail</h3>
        
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {status === 'idle' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center text-slate-400 font-medium py-20 text-sm">
                Awaiting document...
              </motion.div>
            )}
            
            {status !== 'idle' && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                
                {/* Step 1 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-100 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <File className="w-4 h-4" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl bg-white/60 shadow-sm">
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">Document Read</div>
                    <div className="text-sm font-semibold text-slate-700 truncate">{file?.name}</div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-indigo-100 text-indigo-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    {status === 'hashing' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl bg-white/60 shadow-sm">
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">SHA-256 Hash</div>
                    <div className="text-xs font-mono text-slate-600 truncate bg-slate-100 px-2 py-1 rounded">
                      {status === 'hashing' ? 'Generating...' : hash.substring(0,16)+'...'}
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 ${status === 'verified' ? 'bg-teal-100 text-teal-500' : 'bg-slate-100 text-slate-300'}`}>
                    <Database className="w-4 h-4" />
                  </div>
                  <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl shadow-sm transition-colors ${status === 'verified' ? 'bg-white/60' : 'bg-white/30'}`}>
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">Network Check</div>
                    <div className={`text-sm font-semibold ${status === 'verified' ? 'text-slate-700' : 'text-slate-400'}`}>
                      {status === 'verified' ? 'Not found on-chain' : 'Waiting...'}
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 ${status === 'verified' ? 'bg-amber-100 text-amber-500' : 'bg-slate-100 text-slate-300'}`}>
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl shadow-sm transition-colors ${status === 'verified' ? 'bg-white/60' : 'bg-white/30'}`}>
                    <div className="text-xs font-bold text-slate-400 uppercase mb-1">Final Status</div>
                    <div className={`text-sm font-semibold ${status === 'verified' ? 'text-amber-600' : 'text-slate-400'}`}>
                      {status === 'verified' ? 'Unverified' : 'Pending'}
                    </div>
                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
