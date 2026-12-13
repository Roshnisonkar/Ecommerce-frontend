const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

// Server-side fetch helper for public (no-auth) endpoints only — used from
// Server Components, which must not touch the client-side Redux store/axios
// instance (that singleton is per-browser-session, not per-request).
export async function fetchAPI(path, params) {
  const query = params
    ? '?' +
      new URLSearchParams(
        Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== '')
      ).toString()
    : '';

  const res = await fetch(`${API_URL}${path}${query}`, { cache: 'no-store' });
  if (!res.ok) {
    const error = new Error(`Request to ${path} failed with status ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}
