import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguageContext } from '../../context/LanguageContext';

const EMAIL = 'arlindolazaro202@gmail.com';

// Secção que responde a cada pergunta, pela ordem de palette.faq
const TARGETS = ['#experience', '#skills', '#servicos', '#projects', '#education', '#certificates', '#contact'];

/** Perguntas frequentes (Ctrl+K): cada uma leva à secção com a resposta. */
const CommandPalette = () => {
  const { t } = useTranslation();
  const { language } = useLanguageContext();
  const dialog = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const faq = t('palette.faq', { returnObjects: true }) as string[];

  const open = () => {
    setCopied(false);
    if (!dialog.current?.open) dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        open();
      }
    };
    const onScroll = () => setScrolled(window.scrollY > 120);

    onScroll();
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const goTo = (target: string) => {
    close();
    const section = document.querySelector(target);
    section?.scrollIntoView({ behavior: 'smooth' });
    // imagens que carregam pelo caminho deslocam a secção: acerta no fim
    window.setTimeout(() => section?.scrollIntoView({ behavior: 'smooth' }), 1000);
  };

  const copy = () => {
    navigator.clipboard.writeText(EMAIL).then(
      () => setCopied(true),
      () => { window.location.href = `mailto:${EMAIL}`; },
    );
  };

  return (
    <>
      {scrolled && (
        <button
          type="button"
          onClick={open}
          aria-label={t('palette.open')}
          className={`fixed bottom-4 right-4 z-50 h-12 rounded-full bg-[var(--lime)] text-[var(--on-accent)] text-sm font-semibold shadow-lg transition-all duration-300 hover:scale-105 sm:px-5 sm:w-auto w-12 ${scrolled ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-4'}`}
        >
          <span className="sm:hidden" aria-hidden="true">?</span>
          <span className="hidden sm:inline">{t('palette.open')} <kbd className="ml-2 text-xs opacity-70">Ctrl K</kbd></span>
        </button>
      )}

      <dialog
        ref={dialog}
        aria-label={t('palette.title')}
        onClick={(e) => e.target === dialog.current && close()}
        className="m-auto w-[min(92vw,34rem)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] backdrop:bg-black/70"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[var(--border)]">
          <h2 className="text-lg font-bold">{t('palette.title')}</h2>
          <button type="button" onClick={close} aria-label={t('palette.close')} className="px-2 text-2xl leading-none text-[var(--muted)] hover:text-[var(--text)]">
            ×
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto px-5">
          {faq.map((question, i) => (
            <button
              key={question}
              type="button"
              onClick={() => goTo(TARGETS[i])}
              className="group flex w-full items-center justify-between gap-4 border-b border-[var(--border)] py-4 text-left font-medium last:border-0 hover:text-[var(--lime)]"
            >
              {question}
              <span aria-hidden className="text-[var(--lime)] transition-transform group-hover:translate-x-1">→</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 px-5 py-4 border-t border-[var(--border)]">
          <a
            href={`${import.meta.env.BASE_URL}documents/Arlindo_Lazaro_CV${language === 'en' ? '_EN' : ''}.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[var(--lime)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
          >
            {t('hero.downloadCV')}
          </a>
          <button type="button" onClick={copy} className="rounded-full border border-[var(--border)] px-4 py-2 text-sm hover:border-[var(--lime)]">
            {copied ? t('palette.copied') : t('palette.copy')}
          </button>
        </div>
      </dialog>
    </>
  );
};

export default CommandPalette;
