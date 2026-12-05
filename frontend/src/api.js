export async function api(path, { method = 'GET', data } = {}) {
  const response = await fetch((import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '') + path, {
    method,
    credentials: 'include',
    ...(data ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : {}),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) throw new Error(result?.error || 'Service unavailable. Please try again.');
  return result;
}
