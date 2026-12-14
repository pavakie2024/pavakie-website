// Calls our Node API. Attaches the user's ID token when signed in.
// Firebase is loaded on demand so public pages stay light.
export async function api(path, options = {}) {
  const headers = { "Content-Type": "application/json", ...options.headers };
  if (options.auth !== false) {
    const { auth } = await import("./firebase.js");
    const user = auth.currentUser;
    if (user) headers.Authorization = `Bearer ${await user.getIdToken()}`;
  }

  const res = await fetch(path, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}
