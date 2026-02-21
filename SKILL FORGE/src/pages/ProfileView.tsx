import { useParams } from 'react-router-dom';
import { ShieldCheck, FileText } from 'lucide-react';
import type { UserProfile } from './UserRegister';

const STORAGE_KEY = 'certivault_profiles_v1';

const ProfileView = () => {
  const { id } = useParams<{ id: string }>();

  let profile: UserProfile | undefined;
  if (typeof window !== 'undefined') {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const profiles = JSON.parse(raw) as UserProfile[];
        profile = profiles.find((p) => p.id === id);
      } catch {
        profile = undefined;
      }
    }
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <p className="text-sm font-semibold mb-1">Profile not found</p>
          <p className="text-xs text-slate-400">
            This CertiVault ID does not exist in this browser storage. In a full production system this would be
            served by a backend database and accessible from anywhere.
          </p>
        </div>
      </div>
    );
  }

  const createdDate = new Date(profile.createdAt).toLocaleDateString();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-gradient-to-br from-emerald-400 to-sky-500 flex items-center justify-center text-slate-950 font-semibold text-sm">
              {profile.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </div>
            <div>
              <p className="text-lg font-semibold">{profile.name}</p>
              <p className="text-[11px] text-slate-400">Member since {createdDate}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-slate-400 mb-1">CertiVault ID</p>
            <p className="font-mono text-xs bg-slate-900 border border-slate-700 rounded px-2 py-1 inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              {profile.id}
            </p>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold">Verified achievements</p>
            <p className="text-[11px] text-slate-400">
              {profile.certificates.length} certificate{profile.certificates.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="divide-y divide-slate-800 text-xs">
            {profile.certificates.map((cert) => (
              <div key={cert.id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-8 w-8 rounded-md bg-slate-800 flex items-center justify-center">
                    <FileText className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-50 truncate">{cert.title}</p>
                    <p className="text-[11px] text-slate-400 truncate">{cert.issuer}</p>
                  </div>
                </div>
                <div className="text-right text-[11px] text-slate-400">
                  <p>Uploaded: {cert.issueDate}</p>
                  <p>Fingerprint: {cert.fingerprint.slice(0, 10)}…</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-4 text-[11px] text-slate-500">
          This is a read-only public view designed for industries or institutes to inspect a person&apos;s verified
          achievements.
        </p>
      </div>
    </div>
  );
};

export default ProfileView;
