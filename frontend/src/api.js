const trainerTabKey = 'tga:trainer-tab';
let trainerTabId;

function newTrainerTab() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
}

function rememberTrainerTab(tab) {
  trainerTabId = tab;
  try { sessionStorage.setItem(trainerTabKey, tab); } catch { /* Keep the current page usable when storage is unavailable. */ }
  return tab;
}

function currentTrainerTab() {
  if (trainerTabId) return trainerTabId;
  try {
    const saved = sessionStorage.getItem(trainerTabKey);
    if (/^[a-f0-9]{32}$/.test(saved || '')) return rememberTrainerTab(saved);
  } catch { /* Storage is optional. */ }
  return rememberTrainerTab(newTrainerTab());
}

export async function api(path, { method = 'GET', data } = {}) {
  const trainerLogin = path === '/auth/trainer/login' && method === 'POST';
  const trainerRequest = path.startsWith('/trainer/') || path.startsWith('/auth/trainer/');
  // A new sign-in gets its own slot even when the browser duplicated the original tab.
  const tab = trainerRequest ? (trainerLogin ? newTrainerTab() : currentTrainerTab()) : null;
  const response = await fetch((import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '') + path, {
    method,
    credentials: 'include',
    headers: { ...(data ? { 'Content-Type': 'application/json' } : {}), ...(tab ? { 'X-Trainer-Tab': tab } : {}) },
    ...(data ? { body: JSON.stringify(data) } : {}),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) throw Object.assign(new Error(result?.error || 'Service unavailable. Please try again.'), { status: response.status });
  if (trainerLogin) rememberTrainerTab(tab);
  return result;
}
