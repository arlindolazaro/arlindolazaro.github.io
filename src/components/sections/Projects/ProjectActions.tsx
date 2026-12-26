import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaLock } from 'react-icons/fa';
import type { Project } from '../../../data/projectData';

const pill = 'inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-colors';
const primary = `${pill} bg-[var(--lime)] text-[var(--on-accent)] hover:brightness-110`;
const secondary = `${pill} border border-[var(--border)] text-[var(--muted)] hover:border-[var(--lime)] hover:text-[var(--text)]`;

export const ProjectActions = ({ project }: { project: Project }) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.private && (
        <Link to="/#contact" className={secondary} title={`${t('projects.code')}: ${t('projects.onRequest')}`}>
          <FaLock aria-hidden /> {t('projects.onRequest')}
        </Link>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={secondary}>
          <FaGithub aria-hidden /> {project.webUrl ? 'API' : t('projects.code')}
        </a>
      )}
      {project.webUrl && (
        <a href={project.webUrl} target="_blank" rel="noopener noreferrer" className={secondary}>
          <FaGithub aria-hidden /> Web
        </a>
      )}
      {project.demoUrl && (
        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={primary}>
          <FaExternalLinkAlt aria-hidden /> {t('projects.visit')}
        </a>
      )}
    </div>
  );
};
