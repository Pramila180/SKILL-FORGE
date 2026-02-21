import { useState } from 'react';
import { ShieldCheck, Search } from 'lucide-react';
import type { UserProfile } from './UserRegister';

const STORAGE_KEY = 'certivault_profiles_v1';

const VerifyId = () => {
  const [id, setId] = useState('');
  const [result, setResult] = useState<UserProfile | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const handleVerify = () => {
    setStatus(null);
    setResult(null);
    if (!id.trim()) return;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      setStatus('No records available in this browser demo.');
      return;
    }
    try {
      const profiles = JSON.parse(raw) as UserProfile[];
      const found = profiles.find((p) => p.id === id.trim());
      if (!found) {
        setStatus('ID does not exist in this demo data.');
      } else {
        setResult(found);
      }
    } catch {
      setStatus('Stored data is corrupted.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 px-4 py-8">
      <div className="max-w-3xl mx-auto space-y-5">
        <h1 className="text-xl font-semibold tracking-tight">Verify a CertiVault ID</h1>
        <p className="text-xs text-slate-400">
          For industries and institutes. Paste the ID you received from a candidate to confirm that it exists and
          see a high-level overview of their achievements in this browser demo.
        </p>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 text-xs space-y-3">
          <div className="flex flex-col md:flex-row gap-3 items-start md:items-end">
            <div className="flex-1 w-full">
              <label className="text-[11px] font-medium text-slate-200">CertiVault ID</label>
              <input
                type="text"
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-xs outline-none focus:border-emerald-400 font-mono"
                placeholder="CVID-XXXX-XXXX-XX"
              />
            </div>
            <button
              type="button"
              onClick={handleVerify}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold px-3 py-2"
            >
              <Search className="h-3.5 w-3.5" />
              Verify
            </button>
          </div>

          {status && (
            <p className="text-[11px] text-slate-400 bg-slate-900 border border-slate-800 rounded px-3 py-2">
              {status}
            </p>
          )}

          {result && (
            <div className="mt-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] text-emerald-100 font-semibold flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  ID is valid in this demo
                </p>
                <p className="text-[11px] text-emerald-50 mt-1">Name: {result.name}</p>
              </div>
              <div className="text-right text-[11px] text-emerald-50">
                <p>Certificates: {result.certificates.length}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyId;
