import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { education } from '../../../data/educationData';

const STATUS = {
  completed: 'education.statusCompleted',
  'in-progress': 'education.statusInProgress',
  ongoing: 'education.statusOngoing',
} as const;

const Education = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language.startsWith('en') ? 'en' : 'pt';
  const [open, setOpen] = useState(0);
  const timelineRef = useRef<HTMLOListElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 50%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="education"
      className="py-28 bg-[var(--surface)] overflow-hidden transition-colors duration-300"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-20">
          <motion.p
            className="text-[var(--lime)] text-xs font-mono tracking-[0.3em] uppercase mb-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            04 / {t('education.title')}
          </motion.p>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <motion.h2
              className="text-5xl sm:text-7xl font-black leading-none"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="text-[var(--text)] block">
                {t('education.title').split(' ')[0]}
              </span>

              <span className="accent-italic block text-[var(--lime)]">
                {t('education.title').split(' ').slice(1).join(' ')}
              </span>
            </motion.h2>

            <motion.p
              className="text-[var(--muted)] text-sm max-w-xs leading-relaxed sm:text-right"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              {t('education.subtitle')}
            </motion.p>
          </div>
        </div>

        <ol ref={timelineRef} className="relative ml-3 pl-6 sm:pl-10 space-y-6">
          <span aria-hidden className="absolute left-0 inset-y-0 w-0.5 bg-[var(--border)]">
            <motion.span className="absolute top-0 w-full bg-[var(--lime)]" style={{ height: lineHeight }} />
          </span>
          {education.map((edu, i) => {
            const isOpen = open === i;
            return (
              <li key={edu.institution} className="relative">
                <span aria-hidden className="absolute top-10 -left-[31px] sm:-left-[47px] w-4 h-4 rounded-full bg-[var(--lime)] ring-4 ring-[var(--surface)]" />
                <article className={`spotlight rounded-2xl border bg-[var(--black)] transition-colors ${isOpen ? 'border-[var(--lime)]/50' : 'border-[var(--border)]'}`}>
                  <h3>
                    <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} className="w-full flex items-center gap-4 sm:gap-6 p-5 sm:p-7 text-left">
                      <img src={edu.logo} alt="" className="w-14 h-14 sm:w-20 sm:h-20 shrink-0 rounded-xl bg-white object-contain p-1.5" />
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm text-[var(--lime)]">{edu.institution}, {lang === 'en' ? edu.period.replace('Presente', 'Present') : edu.period}</span>
                        <span className="block text-lg sm:text-2xl font-black leading-tight text-[var(--text)] my-1">{edu.degree[lang]}</span>
                        <span className="block text-sm text-[var(--muted)]">{edu.location[lang]} ({t(STATUS[edu.status]).toLowerCase()})</span>
                      </span>
                      <span aria-hidden className={`text-2xl text-[var(--lime)] transition-transform ${isOpen ? 'rotate-45' : ''}`}>+</span>
                    </button>
                  </h3>
                  <motion.div initial={false} animate={{ height: isOpen ? 'auto' : 0 }} className="overflow-hidden" inert={!isOpen}>
                    <div className="px-5 sm:px-7 pb-7">
                      <p className="text-[var(--muted)] max-w-2xl mb-5">{edu.description[lang]}</p>
                      <ul className="flex flex-wrap gap-2">
                        {edu.focus?.map((f) => (
                          <li key={f} className="rounded-full bg-[var(--lime)]/10 px-3 py-1 text-sm text-[var(--text)]">{f}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Education;