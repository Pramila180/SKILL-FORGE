import { useEffect, useState } from 'react';
import { ShieldCheck, FileWarning, CheckCircle2, AlertTriangle } from 'lucide-react';
import type { UserProfile } from './UserRegister';

const STORAGE_KEY = 'certivault_profiles_v1';

type CertificateWithOwner = UserProfile['certificates'][number] & {
  ownerName: string;
  ownerId: string;
};

const AdminPanel = () => {
  const [profiles, setProfiles] = useState<UserProfile[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      setProfiles(JSON.parse(raw) as UserProfile[]);
    } catch {
      setProfiles([]);
    }
  }, []);

  const allCertificates: CertificateWithOwner[] = profiles.flatMap((p) =>
    p.certificates.map((c) => ({ ...c, ownerName: p.name, ownerId: p.id })),
  );

  const fingerprintCounts = allCertificates.reduce<Record<string, number>>((acc, cert) => {
    acc[cert.fingerprint] = (acc[cert.fingerprint] || 0) + 1;
    return acc;
  }, {});

  const duplicates = allCertificates.filter((c) => fingerprintCounts[c.fingerprint] > 1);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 px-4 py-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center">
              <ShieldCheck className="h-4 w-4 text-amber-200" />
            </div>
            <div>
              <p className="text-sm font-semibold">Verification console</p>
              <p className="text-[11px] text-slate-400">Local demo data only – separate from user login flow.</p>
            </div>
          </div>
          <div className="text-right text-[11px] text-slate-400">
            <p>Total profiles: {profiles.length}</p>
            <p>Total certificates: {allCertificates.length}</p>
          </div>
        </header>

        <section className="grid md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
            <p className="text-slate-400 mb-1">Profiles</p>
            <p className="text-2xl font-semibold">{profiles.length}</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
            <p className="text-slate-400 mb-1">Certificates in system</p>
            <p className="text-2xl font-semibold">{allCertificates.length}</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 flex items-center gap-3">
            {duplicates.length === 0 ? (
              <>
                <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                <div>
                  <p className="text-slate-200 text-sm font-semibold">No duplicates detected</p>
                  <p className="text-[11px] text-slate-400">All certificate fingerprints are unique.</p>
                </div>
              </>
            ) : (
              <>
                <AlertTriangle className="h-6 w-6 text-amber-400" />
                <div>
                  <p className="text-slate-200 text-sm font-semibold">Potential duplicates</p>
                  <p className="text-[11px] text-slate-400">{duplicates.length} certificates to review.</p>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 text-xs">
          <div className="flex items-center gap-2 mb-3">
            <FileWarning className="h-4 w-4 text-amber-300" />
            <p className="font-semibold">Duplicate fingerprint monitor</p>
          </div>
          {duplicates.length === 0 ? (
            <p className="text-[11px] text-slate-400">
              No certificate appears more than once by fingerprint. When two different profiles attempt to upload
              the same file, this panel will highlight it.
            </p>
          ) : (
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {duplicates.map((cert) => (
                <div
                  key={`${cert.ownerId}-${cert.id}`}
                  className="border border-amber-500/40 bg-amber-500/10 rounded-lg px-3 py-2 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-[11px] font-semibold text-amber-100">{cert.title}</p>
                    <p className="text-[10px] text-amber-100/80">
                      Owner: {cert.ownerName} ({cert.ownerId})
                    </p>
                  </div>
                  <p className="text-[10px] text-amber-100/80">
                    Fingerprint: {cert.fingerprint.slice(0, 14)}…
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default AdminPanel;
