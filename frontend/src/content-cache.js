import { api } from './api';

const cacheKey = 'tga:public-content:v1:' + (import.meta.env.VITE_API_URL || '/api');
const revisionKey = cacheKey + ':revision';
const freshnessMs = 30_000;
const contentInvalidated = 'tga:content-invalidated';
let inMemory;
let pending;

function revision() {
  try { return localStorage.getItem(revisionKey) || ''; }
  catch { return ''; }
}

export function cachedContent() {
  const version = revision();
  if (inMemory?.version === version) return inMemory;
  try {
    const saved = JSON.parse(sessionStorage.getItem(cacheKey));
    if (saved?.version === version && Number.isFinite(saved.loadedAt) && saved.records) {
      inMemory = saved;
      return saved;
    }
  } catch {
    // The in-memory cache also works when browser storage is unavailable.
  }
  return null;
}

export function loadContent({ fresh = false } = {}) {
  const now = Date.now();
  const saved = cachedContent();
  if (!fresh && saved && now - saved.loadedAt < freshnessMs) return Promise.resolve(saved.records);
  if (pending) return pending;
  const version = revision();
  const request = api('/content').then(records => {
    if (pending === request && version === revision()) {
      inMemory = { records, loadedAt: Date.now(), version };
      try { sessionStorage.setItem(cacheKey, JSON.stringify(inMemory)); } catch { /* Storage is optional. */ }
    }
    return records;
  }).finally(() => {
    if (pending === request) pending = null;
  });
  pending = request;
  return request;
}

export function invalidatePublicContent() {
  try { localStorage.setItem(revisionKey, Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)); }
  catch { /* The current tab still receives the event below. */ }
  window.dispatchEvent(new Event(contentInvalidated));
}

export function watchContentInvalidation(callback) {
  function reset() {
    inMemory = null;
    pending = null;
    try { sessionStorage.removeItem(cacheKey); } catch { /* Storage is optional. */ }
    callback();
  }
  function onStorage(event) {
    if (event.key === revisionKey) reset();
  }
  window.addEventListener(contentInvalidated, reset);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(contentInvalidated, reset);
    window.removeEventListener('storage', onStorage);
  };
}
