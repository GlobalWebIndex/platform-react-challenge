const API_URL = import.meta.env.VITE_API_URL || 'https://api.thecatapi.com/v1';
const API_KEY = import.meta.env.VITE_API_KEY || '';

async function apiFetch(path: string, options: RequestInit = {}) {
  const url = `${API_URL}/${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      'x-api-key': API_KEY,
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    credentials: 'include',
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || res.statusText);
  }

  return res.json();
}

export { apiFetch };
