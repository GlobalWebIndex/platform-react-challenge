import { API_KEY, API_URL } from '../config/config';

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
    credentials: 'omit',
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({
      message: `HTTP error! status: ${res.status}`,
    }));
    throw new Error(
      error.message || `Request failed with status ${res.status}`,
    );
  }

  return res.json();
}

export { apiFetch };
