import { useEffect, useState } from 'react';
import { api, type Report } from '../api';
import { SeverityBadge } from './SeverityBadge';

const dateFormat = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium', timeStyle: 'short' });

export function ReportList() {
  const [reports, setReports] = useState<Report[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api
      .listReports()
      .then((data) => active && setReports(data))
      .catch((err: Error) => active && setError(err.message));
    return () => {
      active = false;
    };
  }, []);

  if (error) return <p className="alert alert--error" role="alert">{error}</p>;
  if (!reports) return <p className="muted" aria-live="polite">Cargando reportes...</p>;
  if (reports.length === 0) {
    return <p className="empty">Todavía no hay reportes. Crea el primero en "Nuevo reporte".</p>;
  }

  return (
    <ul className="grid" aria-label="Reportes de fugas">
      {reports.map((report) => (
        <li key={report.id} className="card">
          {report.photoUrl ? (
            <img className="card__photo" src={report.photoUrl} alt={`Fuga en ${report.address}`} loading="lazy" />
          ) : (
            <div className="card__photo card__photo--empty">Sin foto</div>
          )}
          <div className="card__body">
            <div className="card__meta">
              <SeverityBadge severity={report.severity} />
              <span className={report.isResolved ? 'status status--done' : 'status'}>
                {report.isResolved ? 'Resuelto' : 'Pendiente'}
              </span>
            </div>
            <h3 className="card__title">{report.address}</h3>
            <p className="card__text">{report.description}</p>
            <p className="card__footer">
              #{report.id} · {dateFormat.format(new Date(report.createdAt))}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
