import { FaCode, FaJava, FaLaravel, FaPhp, FaPython, FaReact, FaVuejs } from 'react-icons/fa';
import { SiSpringboot, SiTailwindcss, SiMysql, SiPostgresql, SiTypescript, SiDotnet, SiSqlite } from 'react-icons/si';
import type { ReactElement } from 'react';

export interface Technology {
  name: string;
  icon: ReactElement;
  color: string;
}

export interface Project {
  /** Endereço da página de detalhes: /projectos/<slug> */
  slug: string;
  titleKey: string;
  descriptionKey: string;
  stack: Technology[];
  githubUrl?: string;
  private?: boolean;
  demoUrl?: string;
  /** Repositório do frontend, quando está separado do backend. */
  webUrl?: string;
  details: Record<'pt' | 'en', { overview: string; features: string[] }>;
  featured?: boolean;
  image?: string;
}

export const projects: Project[] = [
  {
    slug: 'sigep',
    titleKey: 'projects.items.sigep.title',
    descriptionKey: 'projects.items.sigep.description',
    details: {
      pt: {
        overview: 'Sistema de gestão escolar que reúne alunos, mensalidades e recibos num só lugar.',
        features: [
          'Gestão de alunos e mensalidades',
          'Pagamentos por M-Pesa, e-Mola ou numerário',
          'Recibos em PDF',
          'Relatórios',
          'Perfis de acesso',
          'Verificação em dois passos',
        ],
      },
      en: {
        overview: 'School management system that brings students, tuition fees and receipts together in one place.',
        features: [
          'Student and tuition management',
          'M-Pesa, e-Mola or cash payments',
          'PDF receipts',
          'Reports',
          'Role-based access',
          'Two-step verification',
        ],
      },
    },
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
    slug: 'ticketflow',
    titleKey: 'projects.items.eventHub.title',
    descriptionKey: 'projects.items.eventHub.description',
    details: {
      pt: {
        overview: 'Interface web para eventos, em React e TypeScript, que consome uma API HTTP.',
        features: [
          'Consulta de eventos',
          'Registo de participantes',
          'Gestão de eventos pelo organizador',
        ],
      },
      en: {
        overview: 'Web interface for events, built with React and TypeScript on top of an HTTP API.',
        features: [
          'Browsing events',
          'Attendee registration',
          'Event management for organisers',
        ],
      },
    },
    stack: [
      { name: 'React', icon: <FaReact />, color: 'text-blue-400' },
      { name: 'TypeScript', icon: <SiTypescript />, color: 'text-blue-300' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-cyan-400' },
    ],
    private: true,
    image: '/images/ticketflow.webp',
  },
  {
    slug: 'indico-diario',
    titleKey: 'projects.items.newsSystem.title',
    descriptionKey: 'projects.items.newsSystem.description',
    details: {
      pt: {
        overview: 'As notícias sobre Moçambique estão espalhadas por muitos sites. O Índico Diário reúne-as num só ponto, organizado por temas, com ligação sempre ao artigo original.',
        features: [
          'Secções de Política, Economia, Desporto, Saúde, Cultura e Tecnologia',
          'Pesquisa e filtro por data',
          'Vídeos da TVM e da STV Notícias, com posições dos canais na televisão',
          'Notícias guardadas no navegador e partilha por WhatsApp, Facebook ou ligação',
          'Português e inglês, com tema claro, escuro ou automático',
          'Cache de 4 horas na Vercel para respeitar o limite da API de notícias',
          'SEO (Open Graph, dados estruturados, sitemap) e cabeçalhos de segurança',
          'Sem registo, publicidade ou ferramentas de estatística',
        ],
      },
      en: {
        overview: 'News about Mozambique is scattered across many websites. Índico Diário brings it together, organised by topic and always linked to the original article.',
        features: [
          'Politics, Economy, Sport, Health, Culture and Technology sections',
          'Search and date filter',
          'TVM and STV Notícias videos, with TV channel numbers',
          'Stories saved in the browser and sharing via WhatsApp, Facebook or link',
          'Portuguese and English, with light, dark or automatic theme',
          '4-hour caching on Vercel to respect the news API limit',
          'SEO (Open Graph, structured data, sitemap) and security headers',
          'No sign-up, advertising or analytics',
        ],
      },
    },
    stack: [
      { name: 'Nuxt', icon: <FaVuejs />, color: 'text-green-400' },
      { name: 'Vue', icon: <FaVuejs />, color: 'text-green-400' },
    ],
    private: true,
    demoUrl: 'https://indico-diario.vercel.app/',
    image: '/images/indico.webp',
  },
  {
    slug: 'drivetest',
    titleKey: 'projects.items.examSimulator.title',
    descriptionKey: 'projects.items.examSimulator.description',
    details: {
      pt: {
        overview: 'Aplicação web para treinar para o exame de condução. Funciona sem backend, com as perguntas guardadas em JSON.',
        features: [
          '11 exames e testes, com 256 perguntas',
          'Perguntas de escolha múltipla com correcção',
          'Cronómetro',
          'Navegação entre perguntas e progresso em tempo real',
          'Resumo final com pontuação',
        ],
      },
      en: {
        overview: 'Web application to practise for the driving exam. It runs without a backend, with questions stored in JSON.',
        features: [
          '11 exams and tests, with 256 questions',
          'Multiple-choice questions with correction',
          'Timer',
          'Question navigation and live progress',
          'Final score summary',
        ],
      },
    },
    stack: [
      { name: 'Next.js', icon: <FaReact />, color: 'text-blue-400' },
      { name: 'React', icon: <FaReact />, color: 'text-blue-400' },
      { name: 'JavaScript', icon: <FaCode />, color: 'text-yellow-400' },
      { name: 'CSS Modules', icon: <FaCode />, color: 'text-cyan-400' },
    ],
    githubUrl: 'https://github.com/arlindolazaro/simulador-exame-conducao',
    demoUrl: 'https://simulador-exame-conducao.vercel.app/',
    image: '/images/simulador.webp',
  },
  {
    slug: 'secure-messaging',
    titleKey: 'projects.items.secureMessaging.title',
    descriptionKey: 'projects.items.secureMessaging.description',
    details: {
      pt: {
        overview: 'Sistema de mensagens seguras com API em Spring Boot (Java 21) e interface em React, em repositórios separados.',
        features: [
          'Criptografia híbrida RSA-2048 e AES-256',
          'Autenticação com JWT',
          'Certificados digitais X.509 e pedidos CSR',
          'Troca de chaves Diffie-Hellman',
          'Mensagens em tempo real por WebSocket',
          'API documentada com Swagger e testes de criptografia',
        ],
      },
      en: {
        overview: 'Secure messaging system with a Spring Boot (Java 21) API and a React interface, in separate repositories.',
        features: [
          'Hybrid RSA-2048 and AES-256 encryption',
          'JWT authentication',
          'X.509 digital certificates and CSR requests',
          'Diffie-Hellman key exchange',
          'Real-time messaging over WebSocket',
          'Swagger-documented API and cryptography tests',
        ],
      },
    },
    stack: [
      { name: 'Java', icon: <FaJava />, color: 'text-red-400' },
      { name: 'Spring Boot', icon: <SiSpringboot />, color: 'text-green-400' },
      { name: 'React', icon: <FaReact />, color: 'text-blue-400' },
      { name: 'PostgreSQL', icon: <SiPostgresql />, color: 'text-indigo-400' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-cyan-400' },
    ],
    githubUrl: 'https://github.com/arlindolazaro/secure-messaging-api.git',
    webUrl: 'https://github.com/arlindolazaro/secure-messaging-web',
    image: '/images/secure.webp',
  },
  {
    slug: 'vestpro',
    titleKey: 'projects.items.vestpro.title',
    descriptionKey: 'projects.items.vestpro.description',
    details: {
      pt: {
        overview: 'Aplicação desktop para Windows de ponto de venda e gestão de stock em lojas de vestuário e perfumaria, com base de dados local.',
        features: [
          'Autenticação com palavra-passe em hash e perfis Gestor e Vendedor',
          'Produtos, categorias, marcas, cores, tamanhos e variações',
          'Clientes, vendas, pagamentos e operações de stock',
          'Dashboard e relatórios de vendas',
          'Base de dados SQLite local com Entity Framework Core',
        ],
      },
      en: {
        overview: 'Windows desktop point-of-sale and stock management app for clothing and perfume shops, with a local database.',
        features: [
          'Hashed-password authentication with Manager and Seller roles',
          'Products, categories, brands, colours, sizes and variants',
          'Customers, sales, payments and stock operations',
          'Sales dashboard and reports',
          'Local SQLite database with Entity Framework Core',
        ],
      },
    },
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
    slug: 'electronics-store',
    titleKey: 'projects.items.ecommerce.title',
    descriptionKey: 'projects.items.ecommerce.description',
    details: {
      pt: {
        overview: 'Sistema de gestão para uma loja de electrónicos, com API REST em Spring Boot e interface em React. Em desenvolvimento: aprovações e relatórios.',
        features: [
          'Autenticação com JWT',
          'Produtos, vendas e compras',
          'Inventário',
          'Gestão de utilizadores',
          'Fluxo de aprovação de compras',
          'Relatórios e gráficos',
        ],
      },
      en: {
        overview: 'Management system for an electronics store, with a Spring Boot REST API and a React interface. Approvals and reports are in progress.',
        features: [
          'JWT authentication',
          'Products, sales and purchases',
          'Inventory',
          'User management',
          'Purchase approval workflow',
          'Reports and charts',
        ],
      },
    },
    stack: [
      { name: 'React', icon: <FaReact />, color: 'text-blue-400' },
      { name: 'Java', icon: <FaJava />, color: 'text-red-400' },
      { name: 'Spring Boot', icon: <SiSpringboot />, color: 'text-green-400' },
      { name: 'MySQL', icon: <SiMysql />, color: 'text-indigo-400' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-cyan-400' },
    ],
    githubUrl: 'https://github.com/arlindolazaro/electronics-store-api.git',
    webUrl: 'https://github.com/arlindolazaro/electronics-store-web',
  },
  {
    slug: 'pdf-ocr-to-word',
    titleKey: 'projects.items.pdfOcr.title',
    descriptionKey: 'projects.items.pdfOcr.description',
    details: {
      pt: {
        overview: 'Aplicação desktop em Python que extrai o texto de um PDF digitalizado e guarda-o em Word.',
        features: [
          'Escolha do PDF pela interface gráfica',
          'OCR em português, página a página',
          'Estado do processamento',
          'Exportação para DOCX',
        ],
      },
      en: {
        overview: 'Python desktop app that extracts text from a scanned PDF and saves it as a Word document.',
        features: [
          'PDF selection through a graphical interface',
          'Portuguese OCR, page by page',
          'Processing status',
          'DOCX export',
        ],
      },
    },
    stack: [
      { name: 'Python', icon: <FaPython />, color: 'text-blue-400' },
      { name: 'Tesseract OCR', icon: <FaCode />, color: 'text-cyan-400' },
    ],
    githubUrl: 'https://github.com/arlindolazaro/pdf-ocr-to-word',
    image: '/images/converter.webp'
  },
];