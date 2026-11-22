import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { api } from '../api';

const MAX_PHOTO_MB = 5;

interface Props {
  onCreated: (notified: boolean) => void;
}

export function ReportForm({ onCreated }: Props) {
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  // Libera la URL temporal de la vista previa cuando cambia o se desmonta el formulario.
  useEffect(() => () => URL.revokeObjectURL(preview), [preview]);

  function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    setError('');
    if (!file) return setPreview('');
    if (file.size > MAX_PHOTO_MB * 1024 * 1024) {
      event.target.value = '';
      setPreview('');
      return setError(`La foto pesa más de ${MAX_PHOTO_MB} MB.`);
    }
    setPreview(URL.createObjectURL(file));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSending(true);
    try {
      const { notified } = await api.createReport(new FormData(event.currentTarget));
      onCreated(notified);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="form form--panel" onSubmit={handleSubmit}>
      <label className="field">
        <span className="field__label">Dirección o referencia</span>
        <input name="address" required maxLength={200} placeholder="Calle Hidalgo 245, Col. Centro" />
      </label>

      <label className="field">
        <span className="field__label">¿Qué observas?</span>
        <textarea name="description" required maxLength={500} rows={4} placeholder="Fuga en la banqueta, brota agua constante" />
      </label>

      <div className="form__row">
        <label className="field">
          <span className="field__label">Severidad</span>
          <select name="severity" required defaultValue="medium">
            <option value="low">Baja</option>
            <option value="medium">Media</option>
            <option value="high">Alta</option>
          </select>
        </label>

        <label className="field">
          <span className="field__label">Teléfono de contacto</span>
          <input
            name="reporterPhone"
            type="tel"
            required
            minLength={10}
            maxLength={20}
            inputMode="tel"
            autoComplete="tel"
            placeholder="4771234567"
          />
        </label>
      </div>

      <label className="field">
        <span className="field__label">Foto de la fuga (obligatoria, máximo {MAX_PHOTO_MB} MB)</span>
        <input name="photo" type="file" accept="image/*" required onChange={handlePhoto} />
      </label>

      {preview ? <img className="preview" src={preview} alt="Vista previa de la foto seleccionada" /> : null}

      {error ? <p className="alert alert--error" role="alert">{error}</p> : null}

      <button type="submit" className="button button--primary" disabled={sending}>
        {sending ? 'Enviando reporte...' : 'Enviar reporte'}
      </button>
    </form>
  );
}
