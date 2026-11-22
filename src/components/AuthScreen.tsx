import { useState, type FormEvent } from 'react';
import { api, type User } from '../api';

interface Props {
  onAuthenticated: (user: User) => void;
}

type Mode = 'login' | 'register';

export function AuthScreen({ onAuthenticated }: Props) {
  const [mode, setMode] = useState<Mode>('login');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email'));
    const password = String(data.get('password'));

    setError('');
    setLoading(true);
    try {
      if (mode === 'register') {
        await api.register({
          name: String(data.get('name')),
          email,
          password,
          isNotificationEnabled: data.get('notifications') === 'on',
        });
      }
      onAuthenticated(await api.login({ email, password }));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  function switchMode(next: Mode) {
    setMode(next);
    setError('');
  }

  const isRegister = mode === 'register';

  return (
    <main className="auth">
      <section className="auth__card" aria-labelledby="auth-title">
        <div className="brand">
          <span className="brand__mark" aria-hidden="true">💧</span>
          <span className="brand__name">AguaFix</span>
        </div>
        <h1 id="auth-title" className="auth__title">
          {isRegister ? 'Crea tu cuenta' : 'Inicia sesión'}
        </h1>
        <p className="auth__subtitle">Reporta fugas de agua en tu colonia y da seguimiento.</p>

        <div className="tabs" role="tablist" aria-label="Acceso">
          <button type="button" role="tab" aria-selected={!isRegister} className="tabs__item" onClick={() => switchMode('login')}>
            Iniciar sesión
          </button>
          <button type="button" role="tab" aria-selected={isRegister} className="tabs__item" onClick={() => switchMode('register')}>
            Registrarme
          </button>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {isRegister ? (
            <label className="field">
              <span className="field__label">Nombre</span>
              <input name="name" required maxLength={100} autoComplete="name" />
            </label>
          ) : null}
          <label className="field">
            <span className="field__label">Correo</span>
            <input name="email" type="email" required maxLength={150} autoComplete="email" />
          </label>
          <label className="field">
            <span className="field__label">Contraseña</span>
            <input
              name="password"
              type="password"
              required
              minLength={isRegister ? 6 : undefined}
              autoComplete={isRegister ? 'new-password' : 'current-password'}
            />
          </label>

          {isRegister ? (
            <label className="check">
              <input name="notifications" type="checkbox" />
              <span>Quiero recibir por correo los avisos de nuevas fugas</span>
            </label>
          ) : null}

          {error ?<p className="alert alert--error" role="alert">{error}</p> : null}

          <button type="submit" className="button button--primary" disabled={loading}>
            {loading ? 'Un momento...' : isRegister ? 'Crear cuenta' : 'Entrar'}
          </button>
        </form>
      </section>
    </main>
  );
}
