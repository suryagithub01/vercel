import React, { useState } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { BrandLogo, BrandName } from '../components/BrandLogo';
import {
  setAdminSession,
  verifyAdminCredentials,
} from '../store/cmsStore';

interface AdminLoginPageProps {
  onNavigate: (path: string) => void;
  onLoginSuccess: (email: string) => void;
}

/**
 * Direct-access administrative sign-in portal reachable exclusively via
 * /admin, /login, or /cms-login (no public links in the site header or footer).
 * Security-hardened: zero pre-filled credentials, zero exposed admin emails,
 * and zero one-click unauthenticated bypass buttons.
 */
export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({
  onNavigate,
  onLoginSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const result = await verifyAdminCredentials(email, password);
      if (result.ok) {
        const cleanEmail = email.trim().toLowerCase();
        setAdminSession(cleanEmail);
        onLoginSuccess(cleanEmail);
      } else {
        setErrorMsg(result.error || 'Authentication failed.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#011F4B] bg-architectural-grid-dark flex flex-col justify-between px-4 py-8 text-white animate-page-in">
      <div className="mx-auto w-full max-w-md flex items-center justify-between">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-white/65 hover:text-[#06C1A6] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Veralica</span>
        </a>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#06C1A6]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Restricted Access
        </span>
      </div>

      <main className="mx-auto w-full max-w-md my-10">
        <div className="rounded-2xl border border-white/12 bg-white p-7 sm:p-8 text-[#011F4B] shadow-2xl">
          <div className="flex justify-center pb-6 border-b border-[#011F4B]/8">
            <BrandLogo variant="light" size="md" />
          </div>

          <div className="mt-6 text-center space-y-1.5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#06C1A6]">
              <BrandName /> CMS
            </p>
            <h1 className="font-display text-2xl font-bold text-[#011F4B]">
              Executive Command Portal
            </h1>
            <p className="text-xs text-[#011F4B]/60">
              Sign in with your authorized corporate credentials.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" autoComplete="off">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/80 mb-1.5"
              >
                Work Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@veralica.com"
                autoComplete="username"
                className="w-full rounded-lg border border-[#011F4B]/15 bg-white px-3.5 py-2.5 text-sm text-[#011F4B] placeholder:text-[#011F4B]/35 focus:border-[#06C1A6] focus:outline-none focus:ring-2 focus:ring-[#06C1A6]/20"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#011F4B]/80 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-[#011F4B]/15 bg-white pl-3.5 pr-10 py-2.5 text-sm text-[#011F4B] placeholder:text-[#011F4B]/35 focus:border-[#06C1A6] focus:outline-none focus:ring-2 focus:ring-[#06C1A6]/20"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#011F4B]/45 hover:text-[#011F4B] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg border border-red-500/25 bg-red-50 px-3.5 py-2.5 text-xs leading-relaxed text-red-800"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#011F4B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#023877] disabled:opacity-60 cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5 text-[#06C1A6]" />
              <span>{submitting ? 'Verifying...' : 'Sign In Securely'}</span>
            </button>
          </form>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-md text-center text-[11px] text-white/45">
        Protected by session expiration and brute-force rate limiting.
      </footer>
    </div>
  );
};
