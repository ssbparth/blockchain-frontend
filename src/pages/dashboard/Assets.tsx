import React, { useState, useEffect } from 'react';
import {
  Settings2,
  Zap,
  Shield,
  Paperclip,
  CheckCircle,
  Loader2,
  XCircle
} from 'lucide-react';

import {
  mintAsset,
  getAssets,
  revokeAsset,
  logAudit
} from '../../lib/api';

export const Assets = () => {
  const [loading, setLoading] = useState(false);
  const [revoking, setRevoking] = useState<number | null>(null);
  const [assets, setAssets] = useState<any[]>([]);

  // Demo admin wallet
  const [wallet] = useState(
    '0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266'
  );

  // --------------------------------------------------
  // FORM DATA
  // --------------------------------------------------

  const [formData, setFormData] = useState({
    asset_name: '',
    asset_type: 'Gold',
    quantity: 1,
    unit: 'grams'
  });

  // --------------------------------------------------
  // UNITS BASED ON ASSET TYPE
  // --------------------------------------------------

  const unitsByType: Record<string, string[]> = {
    Gold: [
      'grams',
      'kilograms',
      'ounces'
    ],

    Crypto: [
      'BTC',
      'ETH',
      'USDT',
      'tokens'
    ],

    'NFT / Digital Asset': [
      'item'
    ],

    Certificate: [
      'certificate'
    ]
  };

  // --------------------------------------------------
  // LOAD ASSETS
  // --------------------------------------------------

  const loadAssets = async () => {
    try {
      const data = await getAssets(wallet);
      setAssets(data.assets || []);
    } catch (e) {
      console.error('Failed to load assets:', e);
    }
  };

  useEffect(() => {
    loadAssets();
  }, []);

  // --------------------------------------------------
  // MINT ASSET
  // --------------------------------------------------

  const handleMint = async () => {
    if (!formData.asset_name.trim()) {
      alert('Please enter an asset name.');
      return;
    }

    if (!formData.quantity || formData.quantity <= 0) {
      alert('Please enter a valid quantity.');
      return;
    }

    setLoading(true);

    try {
      await mintAsset({
        wallet_address: wallet,
        asset_type: formData.asset_type,
        asset_name: formData.asset_name,
        quantity: formData.quantity,
        unit: formData.unit,
        metadata_uri: ''
      });

      await logAudit({
        action: 'Mint Asset',
        details: `Minted ${formData.quantity} ${formData.unit} of ${formData.asset_name}`
      });

      // Clear only the name after minting
      setFormData({
        ...formData,
        asset_name: ''
      });

      await loadAssets();

    } catch (e: any) {
      console.error('Mint failed:', e);
      console.error('Backend response:', e?.response?.data);

      alert(
        e?.response?.data?.detail ||
        'Mint failed! Make sure identity is registered first.'
      );

    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // REVOKE ASSET
  // --------------------------------------------------

  const handleRevoke = async (assetId: number) => {

    if (
      !window.confirm(
        `Are you sure you want to revoke Asset #${assetId}? This action is irreversible on-chain.`
      )
    ) {
      return;
    }

    setRevoking(assetId);

    try {

      await revokeAsset(assetId);

      await logAudit({
        action: 'Revoke Asset',
        details: `Revoked Asset #${assetId}`
      });

      await loadAssets();

    } catch (e: any) {

      console.error('Revoke failed:', e);
      console.error('Backend response:', e?.response?.data);

      alert(
        e?.response?.data?.detail ||
        'Revoke failed.'
      );

    } finally {
      setRevoking(null);
    }
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="h-full flex flex-col gap-6">

      {/* --------------------------------------------- */}
      {/* MINT ASSET FORM */}
      {/* --------------------------------------------- */}

      <div className="glass-card p-6 shadow-xl shadow-slate-200/50 flex flex-wrap gap-4 items-end">

        {/* Asset Name */}
        <div>
          <label className="text-xs font-bold text-slate-500 mb-1 block">
            Asset Name / Identifier
          </label>

          <input
            type="text"
            value={formData.asset_name}
            onChange={e =>
              setFormData({
                ...formData,
                asset_name: e.target.value
              })
            }
            className="glass-input px-4 py-2 text-sm w-52 bg-white/50 border border-slate-200 rounded-xl outline-teal-500"
            placeholder={
              formData.asset_type === 'Gold'
                ? 'e.g. 24K Gold Bar'
                : formData.asset_type === 'Crypto'
                ? 'e.g. Bitcoin'
                : formData.asset_type === 'Certificate'
                ? 'e.g. Blockchain Certificate'
                : 'e.g. Digital Artwork'
            }
          />
        </div>


        {/* Asset Type */}
        <div>
          <label className="text-xs font-bold text-slate-500 mb-1 block">
            Asset Type
          </label>

          <select
            value={formData.asset_type}
            onChange={e => {

              const newType = e.target.value;

              setFormData({
                ...formData,
                asset_type: newType,
                unit: unitsByType[newType][0]
              });

            }}
            className="glass-input px-4 py-2 text-sm w-48 bg-white/50 border border-slate-200 rounded-xl outline-teal-500"
          >

            <option>Gold</option>
            <option>Crypto</option>
            <option>NFT / Digital Asset</option>
            <option>Certificate</option>

          </select>
        </div>


        {/* Quantity */}
        <div>
          <label className="text-xs font-bold text-slate-500 mb-1 block">
            Quantity
          </label>

          <input
            type="number"
            min="0.01"
            step="0.01"
            value={formData.quantity}
            onChange={e =>
              setFormData({
                ...formData,
                quantity: parseFloat(e.target.value) || 1
              })
            }
            className="glass-input px-4 py-2 text-sm w-28 bg-white/50 border border-slate-200 rounded-xl outline-teal-500"
          />
        </div>


        {/* Unit */}
        <div>
          <label className="text-xs font-bold text-slate-500 mb-1 block">
            Unit
          </label>

          <select
            value={formData.unit}
            onChange={e =>
              setFormData({
                ...formData,
                unit: e.target.value
              })
            }
            className="glass-input px-4 py-2 text-sm w-32 bg-white/50 border border-slate-200 rounded-xl outline-teal-500"
          >

            {unitsByType[formData.asset_type].map(unit => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}

          </select>
        </div>


        {/* Mint Button */}
        <button
          onClick={handleMint}
          disabled={loading}
          className="bg-teal-500 text-white px-6 py-2 h-[38px] rounded-xl text-sm font-bold shadow-md shadow-teal-500/20 hover:bg-teal-600 transition-colors flex items-center gap-2 disabled:opacity-60"
        >

          {loading && (
            <Loader2 className="w-4 h-4 animate-spin" />
          )}

          {loading ? 'Minting...' : 'Mint New Asset'}

        </button>

      </div>


      {/* --------------------------------------------- */}
      {/* ASSET DISPLAY */}
      {/* --------------------------------------------- */}

      <div className="glass-card flex-1 p-8 relative overflow-hidden flex flex-col md:flex-row gap-12 items-center">

        {/* Asset Visual */}

        <div className="flex-1 relative w-full h-full min-h-[300px] flex items-center justify-center">

          <div className="absolute inset-0 bg-gradient-to-tr from-slate-100 to-transparent rounded-3xl -z-10" />

          <div className="w-64 h-64 rounded-full bg-white/50 blur-3xl absolute -z-10 mix-blend-multiply" />

          <div className="text-center space-y-4">

            <div className="w-48 h-48 mx-auto bg-gradient-to-br from-teal-400 to-emerald-400 rounded-[2rem] shadow-2xl shadow-teal-500/20 flex items-center justify-center transform rotate-3 hover:rotate-0 transition-all duration-500 cursor-pointer">

              <span className="text-6xl text-white">
                💎
              </span>

            </div>

            <div className="glass-card px-4 py-2 inline-block">

              <span className="text-xs font-bold text-emerald-600 flex items-center gap-2">

                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />

                {assets.length} ASSETS ON-CHAIN

              </span>

            </div>

          </div>

        </div>


        {/* --------------------------------------------- */}
        {/* ASSET CARDS */}
        {/* --------------------------------------------- */}

        <div className="w-full md:w-96 flex flex-col gap-6 relative z-10 h-full overflow-y-auto pr-2">

          {assets.map((asset, i) => (

            <div
              key={i}
              className={`glass-card p-6 shadow-xl shadow-slate-200/50 ${
                !asset.is_valid
                  ? 'opacity-60 grayscale'
                  : ''
              }`}
            >

              <div className="flex justify-between items-center mb-6">

                <h3 className="font-bold text-lg">
                  {asset.asset_name || 'Unnamed Asset'}
                </h3>

                <span className="px-2 py-1 bg-slate-100 text-slate-500 rounded-lg text-xs font-bold">
                  #{asset.id}
                </span>

              </div>


              <div className="grid grid-cols-2 gap-4 mb-6">

                {/* TYPE */}

                <div className="bg-white/60 p-3 rounded-2xl flex flex-col gap-1">

                  <Shield className="w-4 h-4 text-teal-600 mb-1" />

                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    Type
                  </span>

                  <span className="text-sm font-semibold">
                    {asset.asset_type}
                  </span>

                </div>


                {/* QUANTITY */}

                <div className="bg-white/60 p-3 rounded-2xl flex flex-col gap-1">

                  <Zap className="w-4 h-4 text-amber-500 mb-1" />

                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    Quantity
                  </span>

                  <span className="text-sm font-semibold">
                    {asset.quantity} {asset.unit || ''}
                  </span>

                </div>


                {/* IPFS */}

                <div className="bg-white/60 p-3 rounded-2xl flex flex-col gap-1">

                  <Paperclip className="w-4 h-4 text-indigo-500 mb-1" />

                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    IPFS
                  </span>

                  <span
                    className="text-xs font-semibold truncate"
                    title={asset.metadata_uri}
                  >
                    {asset.metadata_uri
                      ? 'Pinned'
                      : 'None'}
                  </span>

                </div>


                {/* STATUS */}

                <div className="bg-white/60 p-3 rounded-2xl flex flex-col gap-1">

                  <CheckCircle
                    className={`w-4 h-4 mb-1 ${
                      asset.is_valid
                        ? 'text-emerald-500'
                        : 'text-rose-500'
                    }`}
                  />

                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    Status
                  </span>

                  <span
                    className={`text-sm font-semibold ${
                      asset.is_valid
                        ? 'text-emerald-600'
                        : 'text-rose-600'
                    }`}
                  >
                    {asset.is_valid
                      ? 'Verified'
                      : 'REVOKED'}
                  </span>

                </div>

              </div>


              {/* REVOKE */}

              {asset.is_valid && (

                <div className="pt-4 border-t border-slate-200/50 flex justify-end">

                  <button
                    onClick={() =>
                      handleRevoke(asset.id)
                    }
                    disabled={
                      revoking === asset.id
                    }
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors"
                  >

                    {revoking === asset.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <XCircle className="w-4 h-4" />
                    )}

                    Revoke Asset

                  </button>

                </div>

              )}

            </div>

          ))}


          {/* NO ASSETS */}

          {assets.length === 0 && (

            <div className="text-center p-10 text-slate-400 font-bold">
              No assets found. Mint one above!
            </div>

          )}

        </div>

      </div>

    </div>
  );
};