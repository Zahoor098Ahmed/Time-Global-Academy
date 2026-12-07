import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from './api';
import { SiteLink } from './preferences';
import './sign-in.css';

const inputClass = 'h-12 w-full rounded-md border border-input bg-transparent px-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring';
const buttonClass = 'inline-flex h-12 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50';
const linkClass = 'font-medium text-primary hover:underline';
export function PasswordField({ label, name, changePassword, children }) {
  const [visible, setVisible] = useState(false);
  return <div className="space-y-2">
    <div className="signin-label-row"><label htmlFor={name}>{label}</label>{children}</div>
    <div className="signin-password">
      <input id={name} name={name} required type={visible ? 'text' : 'password'} autoComplete={changePassword ? 'new-password' : 'current-password'}
        minLength={changePassword ? 8 : undefined} maxLength={128} placeholder="Enter password" className={inputClass} />
      <button type="button" aria-label={(visible ? 'Hide ' : 'Show ') + label.toLowerCase()} aria-controls={name}
        onClick={() => setVisible(value => !value)}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" />
          {visible && <path d="m4 4 16 16" />}
        </svg>
      </button>
    </div>
  </div>;
}

export function SignInHeader() {
  return <header className="signin-header">
      <SiteLink href="/" className="signin-brand">
        <img src="/images/academy-logo.png" alt="" width="38" height="38" />
        <span>Time Global Academy</span>
      </SiteLink>
      <SiteLink href="/" className="signin-back">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5m6 6-6-6 6-6" /></svg>
        <span>Back to website</span>
      </SiteLink>
    </header>;
}

function AuthShell({ title, subtitle, admin = false, registration = false, children }) {
  return <main className={'academy-signin' + (admin ? ' academy-signin-admin' : '') + (registration ? ' academy-signin-register' : '')}>
    <SignInHeader />
    <div className="signin-inner">
      <div className="signin-visual" aria-hidden="true">
        <img className="signin-art" src="/images/academy-sign-in.webp" alt="" width="1536" height="1024" fetchPriority="high" />
      </div>
      <section className="signin-panel" aria-labelledby="signin-title">
        {admin && <p className="signin-area">Staff portal</p>}
        <h1 id="signin-title">{title}</h1>
        <p className="signin-description">{subtitle}</p>
        {children}
      </section>
    </div>
  </main>;
}

const recoverySteps = {
  email: ['Forgot your password?', 'Enter the email address on your account', 'Send verification code'],
  code: ['Check your email', 'Enter the six-digit password reset code', 'Verify code'],
  password: ['Choose a new password', 'Use at least eight characters', 'Save new password'],
};

function PasswordRecovery() {
  const [params] = useSearchParams();
  const admin = params.get('portal') === 'admin';
  const loginPath = admin ? '/admin/login' : '/login';
  const [step, setStep] = useState('email');
  const [challenge, setChallenge] = useState('');
  const [grant, setGrant] = useState('');
  const [status, setStatus] = useState({});
  const navigate = useNavigate();
  const [title, subtitle, action] = recoverySteps[step];

  async function submit(event) {
    event.preventDefault();
    if (status.busy) return;
    const fields = new FormData(event.currentTarget);
    setStatus({ busy: true });
    try {
      if (step === 'email') {
        const result = await api('/auth/forgot-password', { method: 'POST', data: { email: fields.get('email') } });
        setChallenge(result.challenge);
        setStep('code');
      } else if (step === 'code') {
        const result = await api('/auth/verify-reset-code', { method: 'POST', data: { challenge, code: fields.get('code') } });
        setGrant(result.grant);
        setStep('password');
      } else {
        const password = fields.get('password');
        if (password !== fields.get('confirm')) throw new Error('Passwords do not match.');
        await api('/auth/reset-password', { method: 'POST', data: { grant, password } });
        navigate(loginPath + '?reset=success', { replace: true });
        return;
      }
      setStatus({});
    } catch (error) {
      setStatus({ error: error.message });
    }
  }

  return <AuthShell title={title} subtitle={subtitle} admin={admin}>
    {step === 'code' && <p className="mb-4 text-sm text-muted-foreground">If an account matches that email, a code is on its way. It expires in 10 minutes.</p>}
    {status.error && <p role="alert" className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{status.error}</p>}
    <form key={step} className="space-y-4" onSubmit={submit}>
      {step === 'email' && <label className="block space-y-2 text-sm font-medium"><span>Email</span>
        <input className={inputClass} name="email" required type="email" autoComplete="email" placeholder="name@example.com" /></label>}
      {step === 'code' && <label className="block space-y-2 text-sm font-medium"><span>Verification code</span>
        <input className={inputClass} name="code" required inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} /></label>}
      {step === 'password' && <>
        <PasswordField name="password" label="New password" changePassword />
        <PasswordField name="confirm" label="Confirm password" changePassword />
      </>}
      <button type="submit" disabled={status.busy} className={buttonClass}>{status.busy ? 'Please wait…' : action}</button>
    </form>
    <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
      <SiteLink href={loginPath} className={linkClass}>Back to sign in</SiteLink>
      {step !== 'email' && <button type="button" disabled={status.busy} className={linkClass} onClick={() => {
        setStep('email'); setChallenge(''); setGrant(''); setStatus({});
      }}>Request a new code</button>}
    </div>
  </AuthShell>;
}

function accountDestination(params) {
  const next = params.get('next') || '';
  return /^\/(?:admissions|account(?:\/children)?)(?:\?[^#]*)?$/.test(next) ? next : '/account';
}

function SignIn({ admin = false, trainer = false, create = false }) {
  const [params] = useSearchParams();
  const [google, setGoogle] = useState(false);
  const [status, setStatus] = useState({});
  const navigate = useNavigate();
  const destination = accountDestination(params);
  const redirectQuery = destination === '/account' ? '' : '?' + new URLSearchParams({ next: destination });
  useEffect(() => {
    if (!admin && !trainer && !create) api('/auth/config').then(result => setGoogle(result.google)).catch(() => {});
  }, [admin, trainer, create]);
  async function submit(event) {
    event.preventDefault();
    if (status.busy) return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (create && values.password !== values.confirm) {
      setStatus({ error: 'Passwords do not match.' });
      return;
    }
    setStatus({ busy: true });
    try {
      const endpoint = admin ? '/auth/admin/login' : trainer ? '/auth/trainer/login' : create ? '/auth/register' : '/auth/login';
      await api(endpoint, { method: 'POST', data: { name: values.name, email: values.email, password: values.password } });
      navigate(admin ? '/admin' : trainer ? '/trainer' : destination, { replace: true });
    } catch (error) {
      setStatus({ error: error.message });
    }
  }
  const error = status.error || (params.get('error') === 'google' ? 'Unable to sign in with Google.' : '');
  return <AuthShell admin={admin || trainer} registration={create} title={admin ? 'Admin sign in' : trainer ? 'Trainer sign in' : create ? 'Create your account' : 'Welcome back'}
    subtitle={admin ? 'Manage the academy and student records.' : trainer ? 'View your assigned courses and update student progress.' : create ? 'Join as a student or parent.' : 'Sign in to your student or parent account.'}>
    {params.get('reset') === 'success' && <p role="status" className="signin-message">Password changed. Sign in with your new password.</p>}
    {error && <p role="alert" className="signin-error">{error}</p>}
    <form className="space-y-4" onSubmit={submit}>
      {create && <label className="block space-y-2 text-sm font-medium"><span>Full name</span>
        <input className={inputClass} name="name" required autoComplete="name" maxLength={120} /></label>}
      <label className="block space-y-2 text-sm font-medium"><span>Email</span>
        <input className={inputClass} name="email" required type="email" autoComplete="email" placeholder="name@example.com" /></label>
      <PasswordField name="password" label="Password" changePassword={create}>
        {!create && !trainer && <SiteLink href={'/forgot-password' + (admin ? '?portal=admin' : '')} className="text-xs text-primary hover:underline">Forgot password?</SiteLink>}
      </PasswordField>
      {create && <PasswordField name="confirm" label="Confirm password" changePassword />}
      <button type="submit" disabled={status.busy} className={buttonClass}>{status.busy ? 'Please wait?' : create ? 'Create account' : 'Sign in'}</button>
    </form>
    {google && <a className="signin-google" href={(import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '') + '/auth/google'}>Continue with Google</a>}
    {trainer && <p className="signin-other">Forgot your password? Contact the academy admin for a reset.</p>}
    {!admin && !trainer && <p className="signin-other">
      {create ?
        <>Already have an account? <SiteLink href={'/login' + redirectQuery}>Sign in</SiteLink></> :
        <>New to the academy? <SiteLink href={'/register' + redirectQuery}>Create an account</SiteLink></>}
    </p>}
  </AuthShell>;
}

export function AuthPage({ path }) {
  if (path === '/login') return <SignIn />;
  if (path === '/admin/login') return <SignIn admin />;
  if (path === '/trainer/login') return <SignIn trainer />;
  if (path === '/register') return <SignIn create />;
  if (path === '/reset-password') return <Navigate to="/forgot-password" replace />;
  return <PasswordRecovery />;
}
