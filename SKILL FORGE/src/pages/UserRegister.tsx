import { useState } from 'react';
import { nanoid } from 'nanoid';
import { FileUp, Plus, Trash2 } from 'lucide-react';

export type CertificateRecord = {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  fileName: string;
  fileSize: number;
  fingerprint: string;
};

export type UserProfile = {
  id: string; // CertiVault ID
  name: string;
  email: string;
  createdAt: string;
  certificates: CertificateRecord[];
};

const STORAGE_KEY = 'certivault_profiles_v1';

const generateCertiVaultId = () => {
  const random = nanoid(10).toUpperCase();
  const chunks = [random.slice(0, 4), random.slice(4, 8), random.slice(8)];
  return `CVID-${chunks.join('-')}`;
};

const UserRegister = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedProfile, setGeneratedProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) return;
    setFiles(Array.from(event.target.files));
  };

  const fingerprintFile = async (file: File): Promise<string> => {
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  };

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

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim()) {
      setError('Name and email are required.');
      return;
    }
    if (files.length === 0) {
      setError('Please upload at least one certificate.');
      return;
    }

    setIsSubmitting(true);
    try {
      const existingProfiles = loadProfiles();

      const fingerprints: string[] = [];
      const certificates: CertificateRecord[] = [];

      for (const file of files) {
        const fingerprint = await fingerprintFile(file);
        if (fingerprints.includes(fingerprint)) {
          continue; // prevent duplicate within upload batch
        }
        // prevent duplicates across all users
        const duplicateInSystem = existingProfiles.some((profile) =>
          profile.certificates.some((c) => c.fingerprint === fingerprint),
        );
        if (duplicateInSystem) {
          continue;
        }
        fingerprints.push(fingerprint);
        certificates.push({
          id: nanoid(12),
          title: file.name.replace(/\.[^.]+$/, ''),
          issuer: 'Self-uploaded (awaiting institute/admin verification)',
          issueDate: new Date().toISOString().slice(0, 10),
          fileName: file.name,
          fileSize: file.size,
          fingerprint,
        });
      }

      if (certificates.length === 0) {
        setError('All uploaded certificates were detected as duplicates in the system.');
        return;
      }

      const id = generateCertiVaultId();
      const newProfile: UserProfile = {
        id,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        createdAt: new Date().toISOString(),
        certificates,
      };

      const updated = [...existingProfiles, newProfile];
      saveProfiles(updated);
      setGeneratedProfile(newProfile);
      setFiles([]);
    } catch (err) {
      console.error(err);
      setError('Something went wrong while generating your ID. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      <div className="max-w-4xl mx-auto w-full px-4 py-10">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight mb-1">Create your CertiVault ID</h1>
          <p className="text-sm text-slate-400 max-w-2xl">
            Start by registering yourself and uploading your existing certificates one by one. A unique,
            permanent ID will be generated and stored locally in this browser. In production, this would be
            backed by a secure server and database.
          </p>
        </div>

        <div className="grid md:grid-cols-[1.1fr,0.9fr] gap-8 items-start">
          <form
            onSubmit={handleSubmit}
            className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4 shadow-lg shadow-slate-950/70"
          >
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-200">Full name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm outline-none focus:border-emerald-400"
                placeholder="Enter your full legal name"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-200">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm outline-none focus:border-emerald-400"
                placeholder="you@example.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-200 flex items-center gap-1.5">
                <FileUp className="h-3.5 w-3.5 text-emerald-400" />
                Upload your certificates (PDF / images)
              </label>
              <p className="text-[11px] text-slate-500">
                Each certificate is fingerprinted using SHA-256 in your browser so the system can reject exact
                duplicates later.
              </p>
              <label className="mt-1 flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-700 hover:border-emerald-400/70 bg-slate-950/80 px-4 py-8 text-center cursor-pointer">
                <input
                  type="file"
                  accept=".pdf,image/*"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
                <FileUp className="h-6 w-6 text-emerald-400" />
                <span className="text-xs text-slate-200">
                  Click to choose certificates or drop files here
                </span>
                <span className="text-[11px] text-slate-500">Maximum 20 files per registration.</span>
              </label>

              {files.length > 0 && (
                <div className="mt-3 space-y-2 max-h-40 overflow-y-auto text-xs">
                  {files.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-md border border-slate-800 bg-slate-900/90 px-3 py-1.5"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-[11px] text-slate-100">{file.name}</p>
                        <p className="text-[10px] text-slate-500">
                          {(file.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="ml-3 text-slate-500 hover:text-red-400"
                        aria-label="Remove file"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {error && <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-md px-3 py-2">{error}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-500/60 text-slate-950 text-sm font-semibold px-4 py-2.5 w-full md:w-auto"
            >
              <Plus className="h-3.5 w-3.5" />
              {isSubmitting ? 'Generating your ID…' : 'Generate my unique ID'}
            </button>
          </form>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 md:p-6 text-xs space-y-4">
            <h2 className="text-sm font-semibold text-slate-50">What happens after registration?</h2>
            <ol className="list-decimal list-inside space-y-2 text-slate-300">
              <li>Your unique CertiVault ID is generated and linked to your profile.</li>
              <li>All uploaded certificates are stored with a cryptographic fingerprint.</li>
              <li>
                An independent admin (separate login) can later review and mark each certificate as
                organisation-verified.
              </li>
              <li>
                You can share your public profile link (for example, <code className="px-1 rounded bg-slate-800">/p/CVID-XXXX</code>)
                with industries or institutes instead of sending files via WhatsApp or email.
              </li>
            </ol>

            {generatedProfile && (
              <div className="border-t border-slate-800 pt-4 space-y-2">
                <p className="text-[11px] text-emerald-400 font-medium">New ID generated</p>
                <p className="text-sm font-semibold text-slate-50">{generatedProfile.name}</p>
                <p className="text-[11px] text-slate-300">
                  Your CertiVault ID:{' '}
                  <span className="font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                    {generatedProfile.id}
                  </span>
                </p>
                <p className="text-[11px] text-slate-400">
                  Shareable link in this prototype:
                  <br />
                  <code className="text-[10px] bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 inline-block mt-1 break-all">
                    {window.location.origin}/#/profile/{generatedProfile.id}
                  </code>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
