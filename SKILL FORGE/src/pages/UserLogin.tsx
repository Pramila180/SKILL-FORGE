import { useState } from 'react';
import { LogIn } from 'lucide-react';
import type { UserProfile } from './UserRegister';

const STORAGE_KEY = 'certivault_profiles_v1';

const UserLogin = () => {
  const [id, setId] = useState('');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!id.trim()) return;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      setError('No profiles exist in this browser yet.');
      return;
    }
    try {
      const profiles = JSON.parse(raw) as UserProfile[];
      const found = profiles.find((p) => p.id === id.trim());
      if (!found) {
        setError('ID not found in this browser demo.');
        setProfile(null);
      } else {
        setProfile(found);
      }
    } catch {
      setError('Stored data is corrupted.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 px-4 py-8">
      <div className="max-w-3xl mx-auto grid md:grid-cols-[0.9fr,1.1fr] gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 text-xs space-y-4"
        >
          <h1 className="text-lg font-semibold mb-1">Access your vault</h1>
          <p className="text-[11px] text-slate-400">
            Enter your unique CertiVault ID to preview what industries and institutes will see when you share
            your profile link.
          </p>
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-slate-200">CertiVault ID</label>
            <input
              type="text"
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-xs outline-none focus:border-emerald-400 font-mono"
              placeholder="CVID-XXXX-XXXX-XX"
            />
          </div>

          {error && <p className="text-[11px] text-red-400 bg-red-500/10 border border-red-500/30 rounded px-3 py-2">{error}</p>}

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold px-3 py-2"
          >
            <LogIn className="h-3.5 w-3.5" />
            View my profile
          </button>
        </form>

        <div className="text-xs text-slate-300">
          <h2 className="text-sm font-semibold mb-2">What your public profile contains</h2>
          <ul className="space-y-1 list-disc list-inside mb-3 text-slate-300">
            <li>Your name and the date your ID was created.</li>
            <li>A read-only list of all certificates attached to your ID.</li>
            <li>No passwords or private contact details are shown publicly.</li>
          </ul>
          {profile ? (
            <div className="mt-3 border border-slate-800 bg-slate-900/80 rounded-xl p-4">
              <p className="text-[11px] text-emerald-400 mb-1">Preview</p>
              <p className="text-sm font-semibold">{profile.name}</p>
              <p className="text-[11px] text-slate-400 mb-2">ID: {profile.id}</p>
              <p className="text-[11px] text-slate-300 mb-1">Certificates attached:</p>
              <ul className="text-[11px] text-slate-300 space-y-0.5 max-h-28 overflow-y-auto">
                {profile.certificates.map((c) => (
                  <li key={c.id}>{c.title}</li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-[11px] text-slate-500">
              After you enter a valid ID from this browser, a compact preview of the public profile will appear
              here.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
