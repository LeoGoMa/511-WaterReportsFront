export const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');

export type Severity = 'low' | 'medium' | 'high';

export interface User {
  id: number;
  name: string;
  email?: string;
  isNotificationEnabled: boolean;
}

export interface Report {
  id: number;
  address: string;
  description: string;
  severity: Severity;
  reporterPhone: string;
  isResolved: boolean;
  photoUrl: string | null;
  repairPhotoUrl: string | null;
  createdAt: string;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_URL) {
    throw new Error('Falta VITE_API_URL: configura la URL de la API en .env.local');
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, init);
  } catch {
    throw new Error('No se pudo conectar con la API. Revisa tu conexión e intenta de nuevo.');
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    // Nest manda message como texto o como lista de errores de validacion.
    const message = body?.message;
    throw new Error(Array.isArray(message) ? message.join('. ') : message || `Error ${response.status}`);
  }
  return body as T;
}

function postJson<T>(path: string, data: unknown) {
  return request<T>(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export const api = {
  register: (data: { name: string; email: string; password: string; isNotificationEnabled: boolean }) =>
    postJson<User>('/auth/register', data),
  login: (data: { email: string; password: string }) => postJson<User>('/auth/login', data),
  listReports: () => request<Report[]>('/reports'),
  createReport: (form: FormData) =>
    request<{ report: Report; notified: boolean }>('/reports', { method: 'POST', body: form }),
  listUsers: () => request<User[]>('/users'),
};
