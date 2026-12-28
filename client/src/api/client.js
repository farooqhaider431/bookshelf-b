export async function apiFetch(method, url, body, onUnauthorized) {
  const token = localStorage.getItem("token");
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;

  const res = await fetch("/api" + url, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (token && (res.status === 401 || data.error === "Account not available")) {
      if (onUnauthorized) onUnauthorized();
    }
    throw new Error(data.error || "Something went wrong");
  }
  return data;
}
