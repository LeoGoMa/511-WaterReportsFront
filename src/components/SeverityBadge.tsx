import type { Severity } from '../api';

const LABELS: Record<Severity, string> = { low: 'Baja', medium: 'Media', high: 'Alta' };

export function SeverityBadge({ severity }: { severity: Severity }) {
  return <span className={`badge badge--${severity}`}>Severidad {LABELS[severity] ?? severity}</span>;
}
