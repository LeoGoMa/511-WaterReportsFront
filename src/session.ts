import type { User } from './api';

// La version en la llave evita leer datos viejos si cambia la forma del usuario guardado.
const KEY = 'aguafix:session:v1';

export function loadSession(): User | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function saveSession(user: User | null) {
  try {
    if (user) localStorage.setItem(KEY, JSON.stringify({ id: user.id, name: user.name, email: user.email }));
    else localStorage.removeItem(KEY);
  } catch {
    // Sin almacenamiento (modo privado) la sesion dura solo mientras la pestaña esté abierta.
  }
}
