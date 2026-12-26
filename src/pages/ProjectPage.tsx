import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguageContext } from '../context/LanguageContext';
import { projects } from '../data/projectData';
import { ProjectActions } from '../components/sections/Projects/ProjectActions';
import ThemeToggle from '../components/common/ThemeToggle';
import LanguageToggle from '../components/common/LanguageToggle';

const heading = 'mb-5 text-xs font-mono uppercase tracking-[0.3em] text-[var(--lime)]';

const ProjectPage = () => {
  const { slug } = useParams();
  const { t } = useTranslation();
  const { language } = useLanguageContext();
  const project = projects.find((p) => p.slug === slug);
  const title = project ? t(project.titleKey) : '';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  useEffect(() => {
    const before = document.title;
    if (title) document.title = `${title} | Arlindo Cau`;
    return () => { document.title = before; };
  }, [title]);

  if (!project) return <Navigate to="/#projects" replace />;
  const { tagline, challenge, overview, features } = project.details[language];

  return (
    <main className="min-h-screen bg-[var(--black)] text-[var(--text)]">
      <header className="border-b border-[var(--border)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <Link to="/#projects" className="text-sm font-semibold text-[var(--muted)] hover:text-[var(--lime)]">
            ← {t('projects.title')}
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-5xl px-6 py-10 sm:py-16">
        <p className={heading}>{title}</p>
        <h1 className="max-w-3xl text-3xl sm:text-5xl font-black leading-tight">{tagline}</h1>
        <div className="mt-8 mb-8 grid gap-4 sm:grid-cols-2">
          <section className="rounded-2xl border border-[var(--border)] p-5">
            <h2 className={heading}>{t('projects.challenge')}</h2>
            <p className="leading-relaxed text-[var(--muted)]">{challenge}</p>
          </section>
          <section className="rounded-2xl border border-[var(--lime)] bg-[var(--surface)] p-5">
            <h2 className={heading}>{t('projects.solution')}</h2>
            <p className="leading-relaxed">{overview}</p>
          </section>
        </div>
        <ProjectActions project={project} />

        {project.image && (
          <img src={project.image} alt={title} className="mt-10 w-full rounded-2xl border border-[var(--border)]" />
        )}

        <section className="mt-14">
          <h2 className={heading}>{t('projects.features')}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([name, text]) => (
              <li key={name} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <h3 className="mb-1 font-bold">{name}</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className={heading}>{t('projects.tech')}</h2>
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech.name} className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm">
                <span className="text-[var(--lime)]">{tech.icon}</span> {tech.name}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 rounded-2xl bg-[var(--lime)] p-6 sm:p-10 text-[var(--on-accent)]">
          <h2 className="text-2xl sm:text-3xl font-black">{t('projects.ctaTitle')}</h2>
          <p className="mt-2 mb-5">{t('projects.ctaText')}</p>
          <Link to="/#contact" className="inline-flex rounded-full bg-[var(--black)] px-5 py-2.5 text-sm font-semibold text-[var(--text)]">
            {t('hero.contactMe')} →
          </Link>
        </section>
      </article>
    </main>
  );
};

export default ProjectPage;
