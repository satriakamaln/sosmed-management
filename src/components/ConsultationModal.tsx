import { CheckCircle2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { submitLead } from '../services/firestoreService';
import type { Language, PackageId } from '../types/agency';

interface ConsultationModalProps {
  open: boolean;
  lang: Language;
  selectedPackage: PackageId;
  onClose: () => void;
}

export function ConsultationModal({
  open,
  lang,
  selectedPackage,
  onClose,
}: ConsultationModalProps) {
  const t = TRANSLATIONS[lang].modal;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [brandName, setBrandName] = useState('');
  const [packageId, setPackageId] = useState<PackageId>(selectedPackage);
  const [goals, setGoals] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedMode, setSubmittedMode] = useState<'firebase' | 'demo' | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setPackageId(selectedPackage);
  }, [selectedPackage]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback light-dismiss for browsers without closedby="any" (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    setSubmittedMode(null);
    setErrorMsg('');
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');
    try {
      const res = await submitLead({
        name: name.trim(),
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        brandName: brandName.trim(),
        packageId,
        goals: goals.trim(),
      });
      setSubmittedMode(res.mode);
      setName('');
      setEmail('');
      setWhatsapp('');
      setBrandName('');
      setGoals('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.errorFallback);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="consult-dialog-title"
      onClose={handleClose}
      className="max-h-[90dvh] w-[min(94vw,34rem)] overflow-y-auto rounded-2xl p-5 shadow-2xl sm:p-6"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h1 id="consult-dialog-title" className="text-xl font-bold">
            {t.title}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{t.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="rounded-lg p-1.5 text-[var(--text-secondary)] transition hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {submittedMode ? (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
          <h2 className="mt-3 text-lg font-bold">{t.successTitle}</h2>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            {submittedMode === 'firebase' ? t.successFirebase : t.successDemo}
          </p>
          <button
            type="button"
            onClick={handleClose}
            className="mt-5 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            {t.doneBtn}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="lead-name" className="mb-1 block text-sm font-medium">
                {t.nameLabel}
              </label>
              <input
                id="lead-name"
                type="text"
                required
                autoFocus
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="field-input"
              />
              <div className="error-msg">{t.nameError}</div>
            </div>

            <div>
              <label htmlFor="lead-brand" className="mb-1 block text-sm font-medium">
                {t.brandLabel}
              </label>
              <input
                id="lead-brand"
                type="text"
                required
                minLength={2}
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder={t.brandPlaceholder}
                className="field-input"
              />
              <div className="error-msg">{t.brandError}</div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="lead-email" className="mb-1 block text-sm font-medium">
                {t.emailLabel}
              </label>
              <input
                id="lead-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="field-input"
              />
              <div className="error-msg">{t.emailError}</div>
            </div>

            <div>
              <label htmlFor="lead-wa" className="mb-1 block text-sm font-medium">
                {t.waLabel}
              </label>
              <input
                id="lead-wa"
                type="tel"
                required
                minLength={8}
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder={t.waPlaceholder}
                className="field-input"
              />
              <div className="error-msg">{t.waError}</div>
            </div>
          </div>

          <div>
            <label htmlFor="lead-package" className="mb-1 block text-sm font-medium">
              {t.planLabel}
            </label>
            <select
              id="lead-package"
              value={packageId}
              onChange={(e) => setPackageId(e.target.value as PackageId)}
              className="field-input"
            >
              <option value="monthly">{t.planMonthly}</option>
              <option value="annual">{t.planAnnual}</option>
            </select>
          </div>

          <div>
            <label htmlFor="lead-goals" className="mb-1 block text-sm font-medium">
              {t.goalsLabel}
            </label>
            <textarea
              id="lead-goals"
              rows={3}
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              placeholder={t.goalsPlaceholder}
              className="field-input"
            />
          </div>

          {errorMsg && (
            <p className="rounded-lg bg-red-500/10 p-2.5 text-sm text-red-500">{errorMsg}</p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-[var(--border-color)] px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--bg-muted)]"
            >
              {t.cancelBtn}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
            >
              {submitting ? t.submittingBtn : t.submitBtn}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
