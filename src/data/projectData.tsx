import { FaCode, FaJava, FaLaravel, FaPhp, FaPython, FaReact } from 'react-icons/fa';
import { SiSpringboot, SiTailwindcss, SiMysql, SiPostgresql, SiTypescript, SiDotnet, SiSqlite } from 'react-icons/si';
import type { ReactElement } from 'react';

export interface Technology {
  name: string;
  icon: ReactElement;
  color: string;
}

export interface Project {
  titleKey: string;
  descriptionKey: string;
  stack: Technology[];
  githubUrl?: string;
  private?: boolean;
  demoUrl?: string;
  featured?: boolean;
  image?: string;
}

export const projects: Project[] = [
  {
    titleKey: 'projects.items.sigep.title',
    descriptionKey: 'projects.items.sigep.description',
    stack: [
      { name: 'Laravel', icon: <FaLaravel />, color: 'text-red-400' },
      { name: 'PHP', icon: <FaPhp />, color: 'text-indigo-400' },
      { name: 'MySQL', icon: <SiMysql />, color: 'text-blue-400' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-cyan-400' },
      { name: 'Alpine.js', icon: <FaCode />, color: 'text-cyan-400' },
    ],
    private: true,
    featured: true,
    image: '/images/sigep.webp',
  },
  {
    titleKey: 'projects.items.eventHub.title',
    descriptionKey: 'projects.items.eventHub.description',
    stack: [
      { name: 'React', icon: <FaReact />, color: 'text-blue-400' },
      { name: 'TypeScript', icon: <SiTypescript />, color: 'text-blue-300' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-cyan-400' },
    ],
    image: '/images/ticketflow.webp',
    githubUrl: 'https://github.com/arlindolazaro/ticketflow-web',
  },
  {
    titleKey: 'projects.items.examSimulator.title',
    descriptionKey: 'projects.items.examSimulator.description',
    stack: [
      { name: 'React', icon: <FaReact />, color: 'text-blue-400' },
      { name: 'TypeScript', icon: <SiTypescript />, color: 'text-blue-300' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-cyan-400' },
    ],
    githubUrl: 'https://github.com/arlindolazaro/simulador-exame-conducao',
    demoUrl: 'https://simulador-exame-conducao.vercel.app/',
    image: '/images/simulador.webp',
  },
  {
    titleKey: 'projects.items.secureMessaging.title',
    descriptionKey: 'projects.items.secureMessaging.description',
    stack: [
      { name: 'Java', icon: <FaJava />, color: 'text-red-400' },
      { name: 'Spring Boot', icon: <SiSpringboot />, color: 'text-green-400' },
      { name: 'React', icon: <FaReact />, color: 'text-blue-400' },
      { name: 'PostgreSQL', icon: <SiPostgresql />, color: 'text-indigo-400' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-cyan-400' },
    ],
    githubUrl: 'https://github.com/arlindolazaro/secure-messaging-api.git',
    demoUrl: 'https://github.com/arlindolazaro/secure-messaging-web.git',
    image: '/images/secure.webp',
  },
  {
    titleKey: 'projects.items.vestpro.title',
    descriptionKey: 'projects.items.vestpro.description',
    stack: [
      { name: 'C#', icon: <FaCode />, color: 'text-indigo-400' },
      { name: '.NET 8', icon: <SiDotnet />, color: 'text-indigo-400' },
      { name: 'WPF', icon: <FaCode />, color: 'text-blue-400' },
      { name: 'SQLite', icon: <SiSqlite />, color: 'text-cyan-400' },
    ],
    githubUrl: 'https://github.com/arlindolazaro/vestpro-pos',
    image: '/images/vestpro.webp',
  },
  {
    titleKey: 'projects.items.newsSystem.title',
    descriptionKey: 'projects.items.newsSystem.description',
    stack: [
      { name: 'Java', icon: <FaJava />, color: 'text-red-400' },
      { name: 'Spring Boot', icon: <SiSpringboot />, color: 'text-green-400' },
      { name: 'MySQL', icon: <SiMysql />, color: 'text-blue-400' },
    ],
    githubUrl: 'https://github.com/arlindolazaro/news-management-api',
  },
  {
    titleKey: 'projects.items.ecommerce.title',
    descriptionKey: 'projects.items.ecommerce.description',
    stack: [
      { name: 'React', icon: <FaReact />, color: 'text-blue-400' },
      { name: 'Java', icon: <FaJava />, color: 'text-red-400' },
      { name: 'Spring Boot', icon: <SiSpringboot />, color: 'text-green-400' },
      { name: 'PostgreSQL', icon: <SiPostgresql />, color: 'text-indigo-400' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-cyan-400' },
    ],
    githubUrl: 'https://github.com/arlindolazaro/electronics-store-api.git',
    demoUrl: 'https://github.com/arlindolazaro/electronics-store-web.git',
  },
  {
    titleKey: 'projects.items.pdfOcr.title',
    descriptionKey: 'projects.items.pdfOcr.description',
    stack: [
      { name: 'Python', icon: <FaPython />, color: 'text-blue-400' },
      { name: 'Tesseract OCR', icon: <FaCode />, color: 'text-cyan-400' },
    ],
    githubUrl: 'https://github.com/arlindolazaro/pdf-ocr-to-word',
  },
];