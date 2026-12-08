import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import {
  Calendar,
  CheckCircle2,
  Database,
  LogOut,
  Palette,
  Plus,
  Sparkles,
  Trash2,
  Wand2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { DEMO_CONTENT_ITEMS } from '../data/landingData';
import { TRANSLATIONS } from '../i18n/translations';
import { auth, isFirebaseConfigured } from '../lib/firebase';
import {
  createContentItem,
  deleteContentItem,
  fetchBrandKit,
  fetchContentItems,
  saveBrandKit,
  updateContentStatus,
} from '../services/firestoreService';
import type {
  BrandKit,
  ContentFormat,
  ContentItem,
  ContentStatus,
  Language,
  SocialPlatform,
} from '../types/agency';

interface ClientPortalProps {
  lang: Language;
}

const STATUS_BADGE: Record<ContentStatus, string> = {
  Draft: 'bg-slate-500/15 text-slate-400',
  'Waiting Approval': 'bg-amber-500/15 text-amber-500',
  Revision: 'bg-rose-500/15 text-rose-500',
  Approved: 'bg-emerald-500/15 text-emerald-500',
  Scheduled: 'bg-brand-500/15 text-brand-500',
};

export function ClientPortal({ lang }: ClientPortalProps) {
  const t = TRANSLATIONS[lang].portal;

  const [user, setUser] = useState<User | null>(null);
  const [demoSignedIn, setDemoSignedIn] = useState(!isFirebaseConfigured);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'calendar' | 'create' | 'brand'>('calendar');
  const [items, setItems] = useState<ContentItem[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const [revisingId, setRevisingId] = useState<string | null>(null);
  const [revisionInput, setRevisionInput] = useState('');

  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState<SocialPlatform>('Instagram');
  const [format, setFormat] = useState<ContentFormat>('Carousel');
  const [scheduledDate, setScheduledDate] = useState('2026-12-12');
  const [caption, setCaption] = useState('');
  const [aiPrompt, setAiPrompt] = useState('');
  const [savingItem, setSavingItem] = useState(false);

  const [brandKit, setBrandKit] = useState<BrandKit>({
    brandName: 'Melbourne Roast Co.',
    industry: 'F&B / Specialty Coffee',
    toneOfVoice: 'Warm, Engaging, Informative',
    primaryColor: '#e65747',
    targetAudience: 'Coffee lovers & young professionals across Australia',
  });
  const [brandSaved, setBrandSaved] = useState(false);

  const activeUid = user?.uid ?? (demoSignedIn ? 'demo-user' : null);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) return;
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!activeUid) return;
    let mounted = true;

    const loadData = async () => {
      setLoadingData(true);
      try {
        const [loadedItems, loadedBrand] = await Promise.all([
          fetchContentItems(activeUid),
          fetchBrandKit(activeUid),
        ]);
        if (!mounted) return;
        if (!isFirebaseConfigured && loadedItems.length === 0) {
          localStorage.setItem('trendontrack_demo_content', JSON.stringify(DEMO_CONTENT_ITEMS));
          setItems(DEMO_CONTENT_ITEMS);
        } else {
          setItems(loadedItems);
        }
        if (loadedBrand) {
          setBrandKit(loadedBrand);
        }
      } finally {
        if (mounted) setLoadingData(false);
      }
    };

    loadData();
    return () => {
      mounted = false;
    };
  }, [activeUid]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setAuthLoading(true);
    setAuthError('');
    try {
      if (authMode === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    } else {
      setDemoSignedIn(false);
    }
  };

  const handleGenerateAiDraft = () => {
    const brand = brandKit.brandName || 'Your Brand';
    const tone = brandKit.toneOfVoice || 'Warm & Engaging';
    const topicTitle =
      title.trim() || (lang === 'id' ? `Tips Praktis dari ${brand}` : `Quick Tips from ${brand}`);

    setTitle(topicTitle);
    setCaption(
      lang === 'id'
        ? `[HOOK] Masih sering bingung soal ${topicTitle.toLowerCase()}?\n\nDi ${brand}, kami percaya hasil terbaik dimulai dari konsistensi. Simak 3 poin penting yang wajib Anda terapkan minggu ini.\n\nSimpan postingan ini & bagikan ke tim Anda!`
        : `[HOOK] Still figuring out ${topicTitle.toLowerCase()}?\n\nAt ${brand}, we believe consistency drives real growth. Here are 3 quick takeaways you can apply this week.\n\nSave this post & share it with your team!`
    );
    setAiPrompt(
      `Create a ${format} visual for ${platform} featuring "${topicTitle}". Brand: ${brand}, Color accent: ${brandKit.primaryColor}, Tone: ${tone}, Target audience: ${brandKit.targetAudience}. High-contrast clean editorial composition.`
    );
  };

  const handleCreateContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeUid) return;
    setSavingItem(true);
    try {
      const created = await createContentItem({
        ownerUid: activeUid,
        title: title.trim(),
        platform,
        format,
        caption: caption.trim(),
        aiPrompt: aiPrompt.trim(),
        status: 'Waiting Approval',
        scheduledDate,
        revisionNote: '',
      });
      setItems((prev) => [created, ...prev]);
      setTitle('');
      setCaption('');
      setAiPrompt('');
      setActiveTab('calendar');
    } finally {
      setSavingItem(false);
    }
  };

  const handleApprove = async (id: string) => {
    await updateContentStatus(id, 'Approved', '');
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'Approved', revisionNote: '' } : item
      )
    );
  };

  const handleSaveRevision = async (id: string) => {
    if (!revisionInput.trim()) return;
    await updateContentStatus(id, 'Revision', revisionInput.trim());
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: 'Revision', revisionNote: revisionInput.trim() }
          : item
      )
    );
    setRevisingId(null);
    setRevisionInput('');
  };

  const handleDelete = async (id: string) => {
    await deleteContentItem(id);
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSaveBrandKit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeUid) return;
    await saveBrandKit(activeUid, brandKit);
    setBrandSaved(true);
    setTimeout(() => setBrandSaved(false), 3000);
  };

  if (!activeUid) {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-3xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-7 shadow-xl">
          <div className="flex items-center gap-2 text-brand-500">
            <Sparkles className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">{t.authTag}</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold">
            {authMode === 'login' ? t.authLoginTitle : t.authRegisterTitle}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{t.authSubtitle}</p>

          <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="auth-email" className="mb-1 block text-sm font-medium">
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hello@yourbrand.com.au"
                className="field-input"
              />
              <div className="error-msg">Please enter a valid email.</div>
            </div>

            <div>
              <label htmlFor="auth-password" className="mb-1 block text-sm font-medium">
                {t.passwordLabel}
              </label>
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.passwordPlaceholder}
                className="field-input"
              />
              <div className="error-msg">{t.passwordError}</div>
            </div>

            {authError && (
              <p className="rounded-lg bg-red-500/10 p-2.5 text-xs text-red-500">{authError}</p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
            >
              {authLoading ? t.processing : authMode === 'login' ? t.loginBtn : t.registerBtn}
            </button>
          </form>

          <button
            type="button"
            onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
            className="mt-4 w-full text-center text-xs font-semibold text-brand-500 hover:underline"
          >
            {authMode === 'login' ? t.switchToRegister : t.switchToLogin}
          </button>
        </div>
      </main>
    );
  }

  const filteredItems =
    statusFilter === 'ALL' ? items : items.filter((item) => item.status === statusFilter);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Top Status Banner */}
      <div className="mb-8 flex flex-col justify-between gap-4 rounded-3xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-md sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                isFirebaseConfigured
                  ? 'bg-emerald-500/15 text-emerald-500'
                  : 'bg-amber-500/15 text-amber-500'
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              {isFirebaseConfigured ? t.badgeFirebase : t.badgeDemo}
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-bold">
            {t.workspacePrefix} {brandKit.brandName || 'Your Brand'}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {user?.email ? `${t.loggedInAs} ${user.email}` : t.demoSession}
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-[var(--border-color)] px-4 py-2 text-sm font-semibold transition hover:bg-[var(--bg-muted)] sm:self-auto"
        >
          <LogOut className="h-4 w-4" />
          {t.logout}
        </button>
      </div>

      {/* Portal Tabs */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-[var(--border-color)] pb-4">
        <button
          type="button"
          onClick={() => setActiveTab('calendar')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            activeTab === 'calendar'
              ? 'bg-brand-600 text-white'
              : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Calendar className="h-4 w-4" />
          {t.tabCalendar} ({items.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('create')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            activeTab === 'create'
              ? 'bg-brand-600 text-white'
              : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Plus className="h-4 w-4" />
          {t.tabCreate}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('brand')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            activeTab === 'brand'
              ? 'bg-brand-600 text-white'
              : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Palette className="h-4 w-4" />
          {t.tabBrand}
        </button>
      </div>

      {/* Tab 1: Content Calendar */}
      {activeTab === 'calendar' && (
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'ALL', label: t.filterAll },
                { key: 'Waiting Approval', label: 'Waiting Approval' },
                { key: 'Revision', label: 'Revision' },
                { key: 'Approved', label: 'Approved' },
                { key: 'Draft', label: 'Draft' },
              ].map((st) => (
                <button
                  key={st.key}
                  type="button"
                  onClick={() => setStatusFilter(st.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    statusFilter === st.key
                      ? 'bg-brand-600 text-white'
                      : 'border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {loadingData ? (
            <p className="py-12 text-center text-sm text-[var(--text-secondary)]">{t.loading}</p>
          ) : filteredItems.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[var(--border-color)] p-12 text-center">
              <p className="font-semibold">{t.empty}</p>
              <button
                type="button"
                onClick={() => setActiveTab('create')}
                className="mt-4 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white"
              >
                {t.emptyCta}
              </button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-3xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-brand-500">
                        {item.platform} • {item.format}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          STATUS_BADGE[item.status]
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <h2 className="mt-3 text-base font-bold">{item.title}</h2>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {t.schedulePrefix} {item.scheduledDate || t.notSet}
                    </p>

                    <p className="mt-3 whitespace-pre-line rounded-2xl bg-[var(--bg-muted)] p-3 text-xs leading-relaxed">
                      {item.caption}
                    </p>

                    {item.aiPrompt && (
                      <div className="mt-3 rounded-xl border border-brand-500/20 bg-brand-500/5 p-2.5 text-xs">
                        <span className="font-semibold text-brand-500">{t.aiPromptLabel} </span>
                        <span className="text-[var(--text-secondary)]">{item.aiPrompt}</span>
                      </div>
                    )}

                    {item.revisionNote && (
                      <div className="mt-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-500">
                        <strong>{t.revisionNoteLabel}</strong> {item.revisionNote}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 border-t border-[var(--border-color)] pt-4">
                    {revisingId === item.id ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={revisionInput}
                          onChange={(e) => setRevisionInput(e.target.value)}
                          placeholder={t.revisionPlaceholder}
                          className="field-input text-xs"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleSaveRevision(item.id)}
                            className="flex-1 rounded-lg bg-rose-600 py-1.5 text-xs font-semibold text-white"
                          >
                            {t.sendRevision}
                          </button>
                          <button
                            type="button"
                            onClick={() => setRevisingId(null)}
                            className="rounded-lg border border-[var(--border-color)] px-3 py-1.5 text-xs"
                          >
                            {t.cancel}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex gap-2">
                          {item.status !== 'Approved' && (
                            <button
                              type="button"
                              onClick={() => handleApprove(item.id)}
                              className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {t.approve}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setRevisingId(item.id);
                              setRevisionInput(item.revisionNote || '');
                            }}
                            className="rounded-xl border border-[var(--border-color)] px-3 py-1.5 text-xs font-semibold transition hover:bg-[var(--bg-muted)]"
                          >
                            {t.revise}
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          aria-label="Delete content"
                          className="rounded-lg p-1.5 text-[var(--text-secondary)] transition hover:bg-rose-500/10 hover:text-rose-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Create Content & AI Brief */}
      {activeTab === 'create' && (
        <div className="mx-auto max-w-2xl rounded-3xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">{t.createTitle}</h2>
              <p className="text-sm text-[var(--text-secondary)]">{t.createSubtitle}</p>
            </div>
            <button
              type="button"
              onClick={handleGenerateAiDraft}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-500/15 px-3.5 py-2 text-xs font-bold text-brand-500 transition hover:bg-brand-500/25"
            >
              <Wand2 className="h-4 w-4" />
              {t.generateAi}
            </button>
          </div>

          <form onSubmit={handleCreateContent} className="mt-6 space-y-4">
            <div>
              <label htmlFor="c-title" className="mb-1 block text-sm font-medium">
                {t.titleLabel}
              </label>
              <input
                id="c-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.titlePlaceholder}
                className="field-input"
              />
              <div className="error-msg">{t.titleError}</div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="c-platform" className="mb-1 block text-sm font-medium">
                  {t.platformLabel}
                </label>
                <select
                  id="c-platform"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value as SocialPlatform)}
                  className="field-input"
                >
                  <option value="Instagram">Instagram</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-format" className="mb-1 block text-sm font-medium">
                  {t.formatLabel}
                </label>
                <select
                  id="c-format"
                  value={format}
                  onChange={(e) => setFormat(e.target.value as ContentFormat)}
                  className="field-input"
                >
                  <option value="Carousel">Carousel</option>
                  <option value="Reels/Video">Reels/Video</option>
                  <option value="AI Product Photo">AI Product Photo</option>
                  <option value="Single Post">Single Post</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-date" className="mb-1 block text-sm font-medium">
                  {t.dateLabel}
                </label>
                <input
                  id="c-date"
                  type="date"
                  required
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="field-input"
                />
              </div>
            </div>

            <div>
              <label htmlFor="c-caption" className="mb-1 block text-sm font-medium">
                {t.captionLabel}
              </label>
              <textarea
                id="c-caption"
                rows={4}
                required
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder={t.captionPlaceholder}
                className="field-input"
              />
            </div>

            <div>
              <label htmlFor="c-prompt" className="mb-1 block text-sm font-medium">
                {t.promptLabel}
              </label>
              <textarea
                id="c-prompt"
                rows={2}
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder={t.promptPlaceholder}
                className="field-input"
              />
            </div>

            <button
              type="submit"
              disabled={savingItem}
              className="w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
            >
              {savingItem ? t.saving : t.saveContent}
            </button>
          </form>
        </div>
      )}

      {/* Tab 3: Brand Kit */}
      {activeTab === 'brand' && (
        <div className="mx-auto max-w-2xl rounded-3xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-md sm:p-8">
          <h2 className="text-xl font-bold">{t.brandTitle}</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{t.brandSubtitle}</p>

          <form onSubmit={handleSaveBrandKit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bk-name" className="mb-1 block text-sm font-medium">
                  {t.brandNameLabel}
                </label>
                <input
                  id="bk-name"
                  type="text"
                  required
                  value={brandKit.brandName}
                  onChange={(e) => setBrandKit({ ...brandKit, brandName: e.target.value })}
                  className="field-input"
                />
              </div>
              <div>
                <label htmlFor="bk-ind" className="mb-1 block text-sm font-medium">
                  {t.industryLabel}
                </label>
                <input
                  id="bk-ind"
                  type="text"
                  required
                  value={brandKit.industry}
                  onChange={(e) => setBrandKit({ ...brandKit, industry: e.target.value })}
                  className="field-input"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bk-tone" className="mb-1 block text-sm font-medium">
                  {t.toneLabel}
                </label>
                <input
                  id="bk-tone"
                  type="text"
                  required
                  value={brandKit.toneOfVoice}
                  onChange={(e) => setBrandKit({ ...brandKit, toneOfVoice: e.target.value })}
                  className="field-input"
                />
              </div>
              <div>
                <label htmlFor="bk-color" className="mb-1 block text-sm font-medium">
                  {t.colorLabel}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="bk-color"
                    type="color"
                    value={brandKit.primaryColor}
                    onChange={(e) =>
                      setBrandKit({ ...brandKit, primaryColor: e.target.value })
                    }
                    className="h-10 w-14 cursor-pointer rounded-lg border border-[var(--border-color)] bg-transparent p-1"
                  />
                  <span className="text-sm font-mono text-[var(--text-secondary)]">
                    {brandKit.primaryColor}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="bk-audience" className="mb-1 block text-sm font-medium">
                {t.audienceLabel}
              </label>
              <textarea
                id="bk-audience"
                rows={3}
                value={brandKit.targetAudience}
                onChange={(e) =>
                  setBrandKit({ ...brandKit, targetAudience: e.target.value })
                }
                className="field-input"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                {t.saveBrand}
              </button>
              {brandSaved && (
                <span className="text-sm font-semibold text-emerald-500">{t.brandSaved}</span>
              )}
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
