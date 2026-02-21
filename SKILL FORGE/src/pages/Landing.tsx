import { Link } from 'react-router-dom';
import { ShieldCheck, Award, ScanQrCode, UserRound } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-emerald-500/10 border border-emerald-400/40 flex items-center justify-center">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
            </div>
            <div className="leading-tight">
              <p className="font-semibold tracking-tight">CertiVault ID</p>
              <p className="text-xs text-slate-400">Verified certificate identity</p>
            </div>
          </Link>
          <nav className="flex items-center gap-3 text-sm">
            <Link to="/verify" className="text-slate-300 hover:text-emerald-400">Verify ID</Link>
            <Link
              to="/login"
              className="px-3 py-1.5 rounded-full border border-slate-700 hover:border-emerald-400/70 text-xs font-medium bg-slate-900/80 hover:bg-slate-900 transition"
            >
              User Login
            </Link>
            <Link
              to="/admin"
              className="px-3 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-100 text-xs font-medium hover:bg-amber-500/20 hover:border-amber-400 transition flex items-center gap-1.5"
            >
              <ShieldCheck className="h-3.5 w-3.5" /> Admin
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="border-b border-slate-800/80 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
          <div className="max-w-6xl mx-auto px-4 py-12 md:py-20 grid md:grid-cols-[1.1fr,0.9fr] gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-100 mb-4">
                <ScanQrCode className="h-3.5 w-3.5" />
                One permanent ID for all your certificates
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-4">
                A single, verified ID
                <span className="block text-emerald-400">for every certificate you will ever earn.</span>
              </h1>
              <p className="text-sm md:text-base text-slate-300 max-w-xl mb-6">
                CertiVault ID creates a unique, lifelong identity for your achievements. Upload once, share
                your secure link with employers, universities, or anyone who needs to verify your records.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-semibold shadow-lg shadow-emerald-500/25"
                >
                  <UserRound className="h-4 w-4 mr-2" />
                  Create my CertiVault ID
                </Link>
                <Link
                  to="/industry-upload"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-slate-700 text-slate-100 text-sm font-medium hover:border-emerald-400/70 hover:bg-slate-900/80"
                >
                  <Award className="h-4 w-4 mr-2" />
                  Issue certificate as institute
                </Link>
              </div>
              <p className="text-xs text-slate-500 max-w-md">
                No duplicates. Every document is cryptographically fingerprinted on upload. Admins can
                independently verify authenticity before the certificate becomes part of a profile.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 md:p-6 shadow-xl shadow-slate-950/60">
              <h2 className="text-sm font-semibold text-slate-50 mb-4">How your live profile works</h2>
              <p className="text-xs text-slate-300 mb-3">
                Once connected to the backend, your public profile card here will always stay up to date. When an
                industry or institute uploads a new verified certificate, it will instantly appear for anyone
                opening your ID link.
              </p>
              <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                <li>Profile data and certificates stored securely in MongoDB (512 MB free tier).</li>
                <li>Every upload is linked to a permanent public ID and an internal private ID.</li>
                <li>Updates made by institutes are visible to all viewers of that ID in real time.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800/80 bg-slate-950/95">
          <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6 text-xs md:text-sm">
            <div className="space-y-2">
              <p className="text-emerald-400 font-semibold text-xs">Scenario 1 · Industry viewing records</p>
              <h3 className="font-medium text-slate-50">Share ID link instead of sending files</h3>
              <p className="text-slate-300">
                When an industry professional asks for your achievements, you only share your secure CertiVault
                link. They see a read-only, verified history of your certificates—no WhatsApp forwards, no email
                attachments.
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-emerald-400 font-semibold text-xs">Scenario 2 · Institute issuing certificates</p>
              <h3 className="font-medium text-slate-50">Issue directly into the person&apos;s vault</h3>
              <p className="text-slate-300">
                Before handing over a printed certificate, the institute first uploads it here. The learner gets a
                unique, tamper-evident record that lives forever, traceable back to the issuing body.
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-emerald-400 font-semibold text-xs">Storage · MongoDB backend</p>
              <h3 className="font-medium text-slate-50">Live, shared certificate state</h3>
              <p className="text-slate-300">
                The production design uses MongoDB as the central database. When one authorised institute uploads a
                certificate to an ID, everyone else who opens that public or private ID immediately sees the updated
                list of achievements.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-950/95">
        <div className="max-w-6xl mx-auto px-4 py-4 text-[11px] text-slate-500 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CertiVault ID · Prototype interface (front-end only).</p>
          <p className="text-slate-600">Unique ID logic and certificate storage implemented locally for demonstration.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
