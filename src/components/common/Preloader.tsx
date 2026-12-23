import { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const SEEN = 'intro-seen';
const EASE = [0.76, 0, 0.24, 1] as const;

const alreadySeen = () => {
  try { return sessionStorage.getItem(SEEN) === '1'; } catch { return false; }
};

/** Intro curta: uma vez por sessão, ignorada com "reduzir movimento". */
const Preloader = () => {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(() => !alreadySeen());
  const progress = useMotionValue(0);
  const count = useTransform(progress, (v) => String(Math.round(v * 100)).padStart(3, '0'));

  useEffect(() => {
    if (!visible || reduce) return;
    document.body.style.overflow = 'hidden';
    const controls = animate(progress, 1, {
      duration: 1.4,
      ease: EASE,
      onComplete: () => {
        try { sessionStorage.setItem(SEEN, '1'); } catch { /* sem armazenamento */ }
        setVisible(false);
      },
    });
    return () => {
      controls.stop();
      document.body.style.overflow = '';
    };
  }, [visible, reduce, progress]);

  return (
    <AnimatePresence>
      {visible && !reduce && (
        <motion.div
          aria-hidden
          className="fixed inset-0 z-[999] flex flex-col justify-between bg-[var(--black)] p-6 sm:p-12"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" className="w-12 h-12 rounded-full" />

          <div>
            <h2 className="overflow-hidden text-5xl sm:text-8xl font-black tracking-tight text-[var(--text)]">
              <motion.span
                className="block pb-2"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                Arlindo Cau<span className="text-[var(--lime)]">.</span>
              </motion.span>
            </h2>
            <motion.p
              className="mt-3 text-sm sm:text-base text-[var(--muted)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              {t('hero.role')}
            </motion.p>
          </div>

          <div>
            <motion.p className="mb-4 text-right text-4xl sm:text-6xl font-black tabular-nums text-[var(--text)]">
              {count}
            </motion.p>
            <div className="h-px bg-[var(--border)]">
              <motion.div className="h-px origin-left bg-[var(--lime)]" style={{ scaleX: progress }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
