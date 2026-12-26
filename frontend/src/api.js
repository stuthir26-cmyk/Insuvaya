// The only file that talks to the server.
const TOKEN = "insuvaya.token";

export const saveToken = (token) => localStorage.setItem(TOKEN, token);

// api("/my-box") reads. api("/chat", { body: {...} }) sends.
export async function api(path, { body, method, headers } = {}) {
  const response = await fetch(`/api${path}`, {
    method: method || (body ? "POST" : "GET"),
    headers: {
      "Content-Type": "application/json",
      "X-Box-Token": localStorage.getItem(TOKEN) || "",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    const error = new Error(`Server said ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}
