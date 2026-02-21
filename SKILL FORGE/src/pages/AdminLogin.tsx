import { useState } from 'react';
import { Lock, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import AdminPanel from './AdminPanel';

const ADMIN_USER = 'admin@certivault.local';
const ADMIN_PASS = 'admin123';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    if (email === ADMIN_USER && password === ADMIN_PASS) {
      setIsAuthenticated(true);
    } else {
      setError('Invalid admin credentials in this demo.');
    }
  };

  if (isAuthenticated) {
    return <AdminPanel />;
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 text-xs text-slate-50">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-9 w-9 rounded-xl bg-amber-500/15 border border-amber-400/40 flex items-center justify-center">
            <ShieldCheck className="h-5 w-5 text-amber-300" />
          </div>
          <div>
            <p className="text-sm font-semibold">Admin console</p>
            <p className="text-[11px] text-slate-400">Independent from user login</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-slate-200">Admin email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-xs outline-none focus:border-amber-400"
              placeholder="admin@certivault.local"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-slate-200 flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5" /> Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 pr-9 text-xs outline-none focus:border-amber-400"
                placeholder="admin123"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-0 px-2 flex items-center text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          {error && <p className="text-[11px] text-red-400 bg-red-500/10 border border-red-500/30 rounded px-3 py-2">{error}</p>}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-semibold px-3 py-2 mt-1"
          >
            <Lock className="h-3.5 w-3.5" />
            Enter console
          </button>
        </form>

        <p className="text-[10px] text-slate-500 mt-2">
          Demo credentials: <code>admin@certivault.local</code> / <code>admin123</code>. In a real deployment this
          would be backed by a secure authentication service and a separate admin database.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
