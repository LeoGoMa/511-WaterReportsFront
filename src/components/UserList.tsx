import { useEffect, useState } from 'react';
import { api, type User } from '../api';

export function UserList() {
  const [users, setUsers] = useState<User[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api
      .listUsers()
      .then((data) => active && setUsers(data))
      .catch((err: Error) => active && setError(err.message));
    return () => {
      active = false;
    };
  }, []);

  if (error) return <p className="alert alert--error" role="alert">{error}</p>;
  if (!users) return <p className="muted" aria-live="polite">Cargando usuarios...</p>;
  if (users.length === 0) return <p className="empty">No hay usuarios registrados.</p>;

  return (
    <ul className="list" aria-label="Usuarios registrados">
      {users.map((user) => (
        <li key={user.id} className="list__item">
          <span className="avatar" aria-hidden="true">
            {user.name.trim().charAt(0).toUpperCase()}
          </span>
          <span className="list__name">{user.name}</span>
          <span className={user.isNotificationEnabled ? 'status status--done' : 'status'}>
            {user.isNotificationEnabled ? 'Recibe avisos' : 'Sin avisos'}
          </span>
        </li>
      ))}
    </ul>
  );
}
