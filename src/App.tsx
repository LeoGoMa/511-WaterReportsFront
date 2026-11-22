import { useState } from 'react';
import type { User } from './api';
import { loadSession, saveSession } from './session';
import { AuthScreen } from './components/AuthScreen';
import { ReportList } from './components/ReportList';
import { ReportForm } from './components/ReportForm';
import { UserList } from './components/UserList';

type Tab = 'reports' | 'new' | 'users';

const TABS: { id: Tab; label: string }[] = [
  { id: 'reports', label: 'Reportes' },
  { id: 'new', label: 'Nuevo reporte' },
  { id: 'users', label: 'Usuarios' },
];

export default function App() {
  const [user, setUser] = useState<User | null>(loadSession);
  const [tab, setTab] = useState<Tab>('reports');
  const [notice, setNotice] = useState('');

  function login(next: User) {
    saveSession(next);
    setUser(next);
  }

  function logout() {
    saveSession(null);
    setUser(null);
    setTab('reports');
    setNotice('');
  }

  function selectTab(next: Tab) {
    setTab(next);
    setNotice('');
  }

  function handleCreated(notified: boolean) {
    setTab('reports');
    setNotice(
      notified
        ? 'Reporte enviado. La cuadrilla ya recibió el aviso por correo.'
        : 'Reporte guardado, pero no se pudo enviar el correo a la cuadrilla.',
    );
  }

  if (!user) return <AuthScreen onAuthenticated={login} />;

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar__inner">
          <div className="brand">
            <span className="brand__mark" aria-hidden="true">💧</span>
            <span className="brand__name">AguaFix</span>
          </div>
          <div className="topbar__user">
            <span className="muted">Hola, {user.name}</span>
            <button type="button" className="button button--ghost" onClick={logout}>
              Salir
            </button>
          </div>
        </div>
        <nav className="topbar__inner tabs tabs--nav" aria-label="Secciones">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="tabs__item"
              aria-current={tab === item.id ? 'page' : undefined}
              onClick={() => selectTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="content">
        {notice ? <p className="alert alert--success" role="status">{notice}</p> : null}

        {tab === 'reports' ? (
          <section aria-labelledby="reports-title">
            <h1 id="reports-title" className="section-title">Reportes de fugas</h1>
            <ReportList />
          </section>
        ) : tab === 'new' ? (
          <section aria-labelledby="new-title">
            <h1 id="new-title" className="section-title">Nuevo reporte</h1>
            <p className="muted">La foto se guarda en la nube y se envía a la cuadrilla junto con el aviso.</p>
            <ReportForm onCreated={handleCreated} />
          </section>
        ) : (
          <section aria-labelledby="users-title">
            <h1 id="users-title" className="section-title">Usuarios registrados</h1>
            <UserList />
          </section>
        )}
      </main>
    </div>
  );
}
