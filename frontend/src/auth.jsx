import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from './api';
import { SiteLink } from './interactions';

const inputClass = 'h-12 w-full rounded-md border border-input bg-transparent px-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring';
const buttonClass = 'inline-flex h-12 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50';
const linkClass = 'font-medium text-primary hover:underline';
const modeDetails = {
  '/login': ['Welcome back', 'Log in to your account', 'Log in'],
  '/register': ['Create your account', 'Sign up to get started', 'Create account'],
  '/forgot-password': ['Forgot your password?', 'Enter the email address on your account', 'Send reset link'],
  '/reset-password': ['Choose a new password', 'Update the password for your account', 'Reset password'],
};

function PasswordField({ label, name, registration, children }) {
  return <div className="space-y-2"><div className="flex items-center justify-between"><label className="text-sm font-medium" htmlFor={name}>{label}</label>{children}</div>
    <input id={name} name={name} required type="password" autoComplete={registration ? 'new-password' : 'current-password'}
      minLength={registration ? 8 : undefined} maxLength={128} placeholder="••••••••" className={inputClass} /></div>;
}

function AuthShell({ title, subtitle, children }) {
  return <main className="flex min-h-screen items-center justify-center bg-background px-4 py-8 text-foreground">
    <div className="w-full max-w-md">
      <div className="mb-8 text-center">
        <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M3 12h12M10 7l5 5-5 5" /></svg>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-muted-foreground">{subtitle}</p>
      </div>
      <div className="rounded-2xl border border-border bg-card p-8 text-card-foreground shadow-sm">{children}</div>
      <p className="mt-6 text-center text-sm text-muted-foreground"><SiteLink className={linkClass} href="/">Back to Time Global Academy</SiteLink></p>
    </div>
  </main>;
}

function Account() {
  const [account, setAccount] = useState({ loading: true });
  const navigate = useNavigate();
  useEffect(() => {
    api('/auth/me').then(({ user }) => {
      if (!user) navigate('/login', { replace: true });
      else setAccount({ user });
    }).catch(error => setAccount({ error: error.message }));
  }, [navigate]);
  async function logout() {
    try {
      await api('/auth/logout', { method: 'POST' });
      navigate('/', { replace: true });
    } catch (error) {
      setAccount(current => ({ ...current, error: error.message }));
    }
  }
  return <AuthShell title="Your account" subtitle={account.user?.email}>
    {account.loading && <p role="status">Loading your account…</p>}
    {account.error && <p role="alert" className="mb-4 text-sm text-destructive">{account.error}</p>}
    {account.user && <><p className="mb-5 font-medium">Welcome, {account.user.name}.</p><button onClick={logout} className={buttonClass}>Log out</button></>}
  </AuthShell>;
}

export function AuthPage({ path }) {
  const [params] = useSearchParams();
  const [google, setGoogle] = useState(false);
  const [verification, setVerification] = useState(null);
  const [status, setStatus] = useState({ error: params.has('error') ? 'Unable to sign in with Google.' : '' });
  const navigate = useNavigate();
  useEffect(() => {
    api('/auth/config').then(result => setGoogle(result.google)).catch(() => {});
  }, []);
  if (path === '/account') return <Account />;
  const [title, subtitle, action] = modeDetails[path];
  const login = path === '/login';
  const registration = path === '/register';
  const forgot = path === '/forgot-password';
  const reset = path === '/reset-password';
  async function submit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    if ((registration || reset) && fields.password !== fields.confirm) {
      setStatus({ error: 'Passwords do not match.' });
      return;
    }
    setStatus({ busy: true });
    try {
      const result = await api('/auth' + path, { method: 'POST', data: { ...fields, token: reset ? params.get('token') : undefined } });
      if (result.challenge) {
        setVerification({ challenge: result.challenge, email: fields.email });
        setStatus({});
        return;
      }
      if (forgot) setStatus({ message: 'If an account exists for this email, check your inbox for a password reset link.' });
      else navigate(reset ? '/login' : '/account', { replace: true });
    } catch (error) {
      setStatus({ error: error.message });
    }
  }
  if (verification) {
    async function verify(event) {
      event.preventDefault();
      const code = new FormData(event.currentTarget).get('code');
      setStatus({ busy: true });
      try {
        await api('/auth/verify-registration', { method: 'POST', data: { challenge: verification.challenge, code } });
        navigate('/account', { replace: true });
      } catch (error) {
        setStatus({ error: error.message });
      }
    }
    async function resend() {
      setStatus({ busy: true });
      try {
        await api('/auth/resend-registration', { method: 'POST', data: { challenge: verification.challenge } });
        setStatus({ message: 'A new verification code is on its way.' });
      } catch (error) {
        setStatus({ error: error.message });
      }
    }
    return <AuthShell title={title} subtitle={subtitle}>
      <p className="mb-4 text-sm text-muted-foreground">We sent a 6-digit code to <b>{verification.email}</b>.</p>
      {status.error && <p role="alert" className="mb-4 text-sm text-destructive">{status.error}</p>}
      {status.message && <p role="status" className="mb-4 text-sm text-brand-cyan-ink">{status.message}</p>}
      <form className="space-y-4" onSubmit={verify}>
        <label htmlFor="code" className="text-sm font-medium">Verification code</label>
        <input id="code" name="code" required autoFocus inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} className={inputClass} />
        <button type="submit" disabled={status.busy} className={buttonClass}>Verify</button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">Didn?t receive the code? <button className={linkClass} type="button" disabled={status.busy} onClick={resend}>Resend</button></p>
      <button className={'mt-3 w-full text-sm ' + linkClass} type="button" onClick={() => { setVerification(null); setStatus({}); }}>Start again</button>
    </AuthShell>;
  }
  return <AuthShell title={title} subtitle={subtitle}>
    {(login || registration) && <>
      <a className="mb-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md border border-input text-sm font-medium" href={google ? (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '') + '/auth/google' : undefined}
        aria-disabled={!google} onClick={() => { if (!google) setStatus({ error: 'Google sign-in is currently unavailable.' }); }}><b aria-hidden="true">G</b> Continue with Google</a>
      <div className="relative mb-6"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div><div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-3 text-muted-foreground">or</span></div></div>
    </>}
    {status.error && <p role="alert" className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{status.error}</p>}
    {status.message && <p role="status" className="mb-4 text-sm text-brand-cyan-ink">{status.message}</p>}
    <form className="space-y-4" onSubmit={submit}>
      {registration && <div className="space-y-2"><label htmlFor="name" className="text-sm font-medium">Name</label><input className={inputClass} id="name" name="name" required autoComplete="name" maxLength={120} /></div>}
      {!reset && <div className="space-y-2"><label htmlFor="email" className="text-sm font-medium">Email</label><input className={inputClass} id="email" name="email" required type="email" placeholder="you@example.com" autoComplete="email" /></div>}
      {!forgot && <PasswordField name="password" label="Password" registration={!login}>{login && <SiteLink href="/forgot-password" className="text-xs text-primary hover:underline">Forgot password?</SiteLink>}</PasswordField>}
      {(registration || reset) && <PasswordField name="confirm" label="Confirm password" registration />}
      <button type="submit" disabled={status.busy} className={buttonClass}>{status.busy ? 'Please wait…' : action}</button>
    </form>
    <p className="mt-6 text-center text-sm text-muted-foreground">{login ? <>Don’t have an account? <SiteLink href="/register" className={linkClass}>Create one</SiteLink></> : <SiteLink href="/login" className={linkClass}>Back to log in</SiteLink>}</p>
  </AuthShell>;
}
