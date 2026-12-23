import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { projects } from '../../../data/projectData';
import { ProjectCard } from './ProjectCard';

const ALL = 'all';
const TECHS = [...new Set(projects.flatMap((p) => p.stack.map((s) => s.name)))];

const Projects = () => {
  const { t } = useTranslation();
  const [tech, setTech] = useState(ALL);
  const visible = projects
    .filter((p) => tech === ALL || p.stack.some((s) => s.name === tech))
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  return (
    <section id="projects" className="py-24 bg-[var(--surface)]">
      <div className="container mx-auto px-6">
        <motion.p
          className="text-[var(--lime)] text-xs font-mono tracking-[0.3em] uppercase mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          06 / {t('projects.title')}
        </motion.p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-16">
          <motion.h2
            className="text-4xl sm:text-6xl font-black text-[var(--text)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {t('projects.title').slice(0, 3)}<span className="accent-italic">{t('projects.title').slice(3)}</span>
          </motion.h2>
          <p className="text-[var(--muted)] max-w-xs text-sm">{t('projects.subtitle')}</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {[ALL, ...TECHS].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={tech === name}
              onClick={() => setTech(name)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${tech === name ? 'bg-[var(--lime)] border-[var(--lime)] text-[var(--on-accent)] font-semibold' : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)]'}`}
            >
              {name === ALL ? t('projects.all') : name}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => {
              const large = tech === ALL && p.featured;
              return (
                <motion.div
                  key={p.titleKey}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  className={large ? 'sm:col-span-2 lg:col-span-3' : ''}
                >
                  <ProjectCard project={p} large={large} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;