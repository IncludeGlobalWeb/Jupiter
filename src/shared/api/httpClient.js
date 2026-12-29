export const API_URL = import.meta.env.VITE_API_URL;
export async function getJson(path, options) {
  const res = await fetch(API_URL + path, options);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}
