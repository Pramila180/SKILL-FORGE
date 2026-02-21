import { useState } from 'react';
import { FileUp, Search, ShieldCheck } from 'lucide-react';
import type { UserProfile, CertificateRecord } from './UserRegister';

const STORAGE_KEY = 'certivault_profiles_v1';

const IndustryUpload = () => {
  const [targetId, setTargetId] = useState('');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const loadProfiles = (): UserProfile[] => {
    if (typeof window === 'undefined') return [];
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
      return JSON.parse(raw) as UserProfile[];
    } catch {
      return [];
    }
  };

  const saveProfiles = (profiles: UserProfile[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
  };

  const handleLookup = () => {
    const profiles = loadProfiles();
    const found = profiles.find((p) => p.id === targetId.trim());
    setProfile(found || null);
    setStatus(found ? null : 'No profile found for this ID in this browser demo.');
  };

  const fingerprintFile = async (fileToPrint: File): Promise<string> => {
    const buffer = await fileToPrint.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  };

  const handleUpload = async () => {
    if (!profile || !file) return;
    setStatus(null);
    const profiles = loadProfiles();
    const idx = profiles.findIndex((p) => p.id === profile!.id);
    if (idx === -1) {
      setStatus('Profile not found in storage.');
      return;
    }

    const fingerprint = await fingerprintFile(file);

    const duplicateAnywhere = profiles.some((p) =>
      p.certificates.some((c) => c.fingerprint === fingerprint),
    );
    if (duplicateAnywhere) {
      setStatus('This certificate already exists in the system and cannot be uploaded again.');
      return;
    }

    const newCert: CertificateRecord = {
      id: `${profile.id}-${Date.now()}`,
      title: file.name.replace(/\.[^.]+$/, ''),
      issuer: 'Industry / institute upload (unverified)',
      issueDate: new Date().toISOString().slice(0, 10),
      fileName: file.name,
      fileSize: file.size,
      fingerprint,
    };

    profiles[idx] = {
      ...profiles[idx],
      certificates: [...profiles[idx].certificates, newCert],
    };

    saveProfiles(profiles);
    setProfile(profiles[idx]);
    setFile(null);
    setStatus('Certificate uploaded and attached to this ID (pending admin verification).');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-2xl font-semibold tracking-tight">Upload certificate for a CertiVault ID</h1>
        <p className="text-xs text-slate-400 max-w-2xl">
          For institutes and industries. Instead of sending certificates over email or WhatsApp, attach them
          directly to the learner&apos;s permanent ID. In this prototype all data is kept in this browser only.
        </p>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-start md:items-end">
            <div className="flex-1 w-full">
              <label className="text-xs font-medium text-slate-200 mb-1 block">Target CertiVault ID</label>
              <input
                type="text"
                value={targetId}
                onChange={(e) => setTargetId(e.target.value)}
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm outline-none focus:border-emerald-400 font-mono"
                placeholder="CVID-XXXX-XXXX-XX"
              />
            </div>
            <button
              type="button"
              onClick={handleLookup}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold px-3 py-2"
            >
              <Search className="h-3.5 w-3.5" />
              Find profile
            </button>
          </div>

          {profile && (
            <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-3 text-xs flex items-center justify-between gap-3">
              <div>
                <p className="font-medium text-slate-50">{profile.name}</p>
                <p className="text-[11px] text-slate-400">{profile.email}</p>
              </div>
              <p className="text-[11px] text-slate-400">
                Current certificates: <span className="font-semibold">{profile.certificates.length}</span>
              </p>
            </div>
          )}

          {profile && (
            <div className="mt-4 space-y-2 text-xs">
              <label className="font-medium text-slate-200 flex items-center gap-1.5">
                <FileUp className="h-3.5 w-3.5 text-emerald-400" />
                Upload new certificate for this person
              </label>
              <input
                type="file"
                accept=".pdf,image/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="block w-full text-[11px] text-slate-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-emerald-500 file:text-slate-950 hover:file:bg-emerald-400"
              />
              <button
                type="button"
                disabled={!file}
                onClick={handleUpload}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-500/60 text-slate-950 text-xs font-semibold px-3 py-2 mt-1"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Attach to ID
              </button>
            </div>
          )}

          {status && (
            <p className="mt-3 text-[11px] text-emerald-300 bg-emerald-500/5 border border-emerald-500/30 rounded px-3 py-2">
              {status}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default IndustryUpload;
