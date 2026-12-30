import { useId, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FaPaperPlane, FaCheck } from 'react-icons/fa';
import { sendContact } from '../../../lib/sendContact';

const EMPTY = { name: '', email: '', message: '', honey: '' };

const FloatingInput = ({
  id,
  type,
  label,
  value,
  onChange,
}: {
  id: string;
  type: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
}) => {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required
        className="peer w-full bg-[var(--black)]/40 border border-[var(--border)] rounded-xl
                   px-5 pt-6 pb-2 text-[var(--text)]
                   focus:outline-none focus:border-[var(--lime)]/50 focus:ring-2 focus:ring-[var(--lime)]/15
                   transition-all duration-300"
      />
      <label
        htmlFor={id}
        className={`absolute left-5 transition-all duration-200 pointer-events-none
          ${active ? 'top-2 text-[10px] tracking-wide uppercase text-[var(--lime)]' : 'top-1/2 -translate-y-1/2 text-sm text-[var(--muted)]'}
        `}
      >
        {label}
      </label>
    </div>
  );
};

const ContactForm = () => {
  const { t } = useTranslation();
  const uid = useId();
  const [data, setData] = useState(EMPTY);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'invalid'>('idle');
  const sending = status === 'sending';
  const [msgFocused, setMsgFocused] = useState(false);

  const MAX_MESSAGE = 500;
  const msgActive = msgFocused || data.message.length > 0;

  // Os campos só são limpos depois de o FormSubmit confirmar o envio.
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending' || data.honey) return;
    const sent = { name: data.name.trim(), email: data.email.trim(), message: data.message.trim(), honey: '' };
    if (!sent.name || !sent.email || !sent.message) return setStatus('invalid');

    setStatus('sending');
    try {
      const ok = await sendContact(sent);
      if (ok) setData(EMPTY);
      setStatus(ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="relative"
    >
      {status === 'sent' ? (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl px-6 py-10 flex flex-col items-center text-center gap-3"
        >
          <span className="w-12 h-12 rounded-full bg-[var(--lime)] text-[var(--on-accent)] flex items-center justify-center">
            <FaCheck />
          </span>
          <p className="text-lg font-semibold text-[var(--text)]">{t('contact.successTitle')}</p>
          <p className="text-sm text-[var(--muted)]">{t('contact.successMsg')}</p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-2 border border-[var(--border)] rounded-lg px-4 py-2 text-sm font-semibold text-[var(--text)]"
          >
            {t('contact.sendAnother')}
          </button>
        </motion.div>
      ) : (
      <form
        onSubmit={submit}
        className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 space-y-4 sm:space-y-6 transition-all duration-300"
      >
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          <FloatingInput
            id={`${uid}-name`}
            type="text"
            label={t('contact.namePlaceholder')}
            value={data.name}
            onChange={(v) => setData({ ...data, name: v })}
          />
          <FloatingInput
            id={`${uid}-email`}
            type="email"
            label={t('contact.emailPlaceholder')}
            value={data.email}
            onChange={(v) => setData({ ...data, email: v })}
          />
        </div>

        <input
          type="text"
          name="_honey"
          autoComplete="off"
          tabIndex={-1}
          value={data.honey}
          onChange={(e) => setData({ ...data, honey: e.target.value })}
          className="absolute -left-[9999px] w-px h-px opacity-0"
        />

        <div className="relative">
          <textarea
            id={`${uid}-message`}
            rows={5}
            maxLength={MAX_MESSAGE}
            value={data.message}
            onChange={(e) => setData({ ...data, message: e.target.value })}
            onFocus={() => setMsgFocused(true)}
            onBlur={() => setMsgFocused(false)}
            required
            className="peer w-full bg-[var(--black)]/40 border border-[var(--border)] rounded-xl
                       px-5 pt-6 pb-6 text-[var(--text)] resize-none
                       focus:outline-none focus:border-[var(--lime)]/50 focus:ring-2 focus:ring-[var(--lime)]/15
                       transition-all duration-300"
          />
          <label
            htmlFor={`${uid}-message`}
            className={`absolute left-5 transition-all duration-200 pointer-events-none
              ${msgActive ? 'top-2 text-[10px] tracking-wide uppercase text-[var(--lime)]' : 'top-6 text-sm text-[var(--muted)]'}
            `}
          >
            {t('contact.messagePlaceholder')}
          </label>
          <span className="absolute bottom-2 right-4 text-[10px] font-mono text-[var(--muted)]">
            {data.message.length}/{MAX_MESSAGE}
          </span>
        </div>

        <div role="status" aria-live="polite" className="text-sm empty:hidden">
          {status === 'invalid' && <p className="text-red-500">{t('contact.invalidMsg')}</p>}
          {status === 'error' && (
            <p className="text-red-500">
              {t('contact.errorMsg')}{' '}
              <a className="underline font-semibold" href="mailto:arlindolazaro202@gmail.com">
                {t('contact.mailFallback')}
              </a>
            </p>
          )}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          disabled={sending}
          className="relative w-full overflow-hidden flex items-center justify-center gap-3
                     bg-[var(--lime)] text-[var(--on-accent)] py-4 rounded-xl font-semibold uppercase tracking-wide
                     hover:brightness-110
                     disabled:opacity-70 transition-all duration-300"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -translate-x-full hover:translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out"
          />
          <AnimatePresence mode="wait" initial={false}>
            {sending ? (
              <motion.span
                key="sending"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="relative z-10 flex items-center gap-3"
              >
                <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                {t('contact.sending')}
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="relative z-10 flex items-center gap-3"
              >
                <FaPaperPlane />
                {t('contact.send')}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </form>
      )}
    </motion.div>
  );
};

export default ContactForm;