import React, { useState } from 'react';
import { AlertCircle, Loader2, ShieldCheck } from 'lucide-react';
import { loginDishaDirect } from '../lib/dishaApi';

interface DishaLoginGateModalProps {
  logoUrl: string;
  onLoggedIn: () => void;
}

export const DishaLoginGateModal: React.FC<DishaLoginGateModalProps> = ({
  logoUrl,
  onLoggedIn,
}) => {
  const [mobileOrEmail, setMobileOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;

    setError('');
    setLoading(true);
    try {
      await loginDishaDirect(mobileOrEmail.trim(), password);
      setPassword('');
      onLoggedIn();
    } catch (loginError: any) {
      setError(
        loginError?.message ||
          'Disha login failed. Please check your mobile/email and password.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex min-h-[100dvh] items-center justify-center overflow-y-auto bg-slate-950 px-4 py-6 text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/95 p-6 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <img
            src={logoUrl}
            alt="HIMDOC"
            className="h-12 w-12 rounded-2xl object-cover"
          />
          <div>
            <h1 className="text-xl font-extrabold tracking-wide">HIMDOC</h1>
            <p className="text-xs text-slate-400">Disha Online Classes Login</p>
          </div>
        </div>

        <div className="mb-5 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-indigo-400" />
          <h2 className="text-xl font-bold">Sign in to Disha Classes</h2>
        </div>
        <p className="text-sm leading-relaxed text-slate-400">
          Use your registered Disha mobile number or email and password. Your
          password is sent only to the secure login endpoint and is not saved by
          HIMDOC.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-300"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <label className="block text-sm font-medium text-slate-300">
            Mobile number or email
            <input
              autoComplete="username"
              inputMode="email"
              required
              value={mobileOrEmail}
              onChange={(event) => setMobileOrEmail(event.target.value)}
              placeholder="Registered mobile or email"
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-indigo-400"
            />
          </label>

          <label className="block text-sm font-medium text-slate-300">
            Password
            <div className="relative mt-1.5">
              <input
                autoComplete="current-password"
                required
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Disha account password"
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 pr-16 text-sm text-white outline-none placeholder:text-slate-600 focus:border-indigo-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                className="absolute inset-y-0 right-3 text-xs font-semibold text-indigo-300"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>

          <button
            type="submit"
            disabled={loading || !mobileOrEmail.trim() || !password}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Verifying account…
              </>
            ) : (
              'Continue to HIMDOC'
            )}
          </button>
        </form>

        <p className="mt-5 text-center text-[11px] text-slate-500">
          Sign in with your own Disha account. Batch access remains subject to
          your Disha subscription.
        </p>
      </div>
    </div>
  );
};
