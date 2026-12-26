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
  details: Record<'pt' | 'en', { tagline: string; challenge: string; overview: string; features: [string, string][] }>;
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
        tagline: "A escola em ordem: cada aluno, cada mensalidade, cada recibo.",
        challenge: "Quando alunos, pagamentos e recibos andam em sítios diferentes, saber quem pagou e o que falta dá trabalho.",
        overview: "O SIGEP reúne tudo num só sistema de gestão escolar, do registo do aluno ao recibo em PDF.",
        features: [
          ["Pagamentos como se paga cá", "M-Pesa, e-Mola ou numerário."],
          ["Recibos na hora", "Recibos emitidos em PDF."],
          ["Alunos e mensalidades", "A informação escolar e financeira no mesmo lugar."],
          ["Painel do director", "Valores recebidos nos últimos 6 meses e mensalidades pagas e pendentes do mês."],
          ["Atrasos à vista", "Lista dos alunos em atraso e o valor em dívida."],
          ["Calendário e notificações", "Acesso directo a partir do painel."],
          ["Também no telemóvel", "O painel adapta-se ao ecrã pequeno."],
          ["Relatórios", "Uma visão do que se passa na escola."],
          ["Cada um no seu papel", "Perfis de acesso separam o que cada utilizador pode fazer."],
          ["Conta protegida", "Verificação em dois passos."],
        ],
      },
      en: {
        tagline: "A school in order: every student, every fee, every receipt.",
        challenge: "When students, payments and receipts live in different places, knowing who has paid and what is missing takes work.",
        overview: "SIGEP brings everything into one school management system, from student records to PDF receipts.",
        features: [
          ["Payments the local way", "M-Pesa, e-Mola or cash."],
          ["Instant receipts", "Receipts issued as PDF."],
          ["Students and fees", "School and financial information in one place."],
          ["Director dashboard", "Amounts received over the last 6 months and paid and pending fees for the month."],
          ["Arrears in sight", "List of students in arrears and the amount owed."],
          ["Calendar and notifications", "Reached straight from the dashboard."],
          ["On mobile too", "The dashboard adapts to small screens."],
          ["Reports", "A view of what is happening in the school."],
          ["Everyone in their role", "Access profiles separate what each user can do."],
          ["Protected accounts", "Two-step verification."],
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
        tagline: "Do primeiro clique à inscrição: eventos sem complicações.",
        challenge: "Quem participa quer encontrar um evento e inscrever-se depressa. Quem organiza precisa de o gerir sem voltas.",
        overview: "O TicketFlow serve os dois lados numa só interface web, ligada a uma API HTTP.",
        features: [
          ["Descobrir eventos", "Pesquisa com filtros por local, data e preço."],
          ["Por categorias", "Música, festas, negócios, cultura, teatro, cinema e mais."],
          ["Publicar um evento", "Entrada directa para quem organiza."],
          ["Inscrever participantes", "Registo de participantes nos eventos."],
          ["Área do organizador", "Gestão dos eventos por quem os organiza."],
        ],
      },
      en: {
        tagline: "From first click to sign-up: events made simple.",
        challenge: "Attendees want to find an event and register quickly. Organisers need to manage it without hassle.",
        overview: "TicketFlow serves both sides in a single web interface, connected to an HTTP API.",
        features: [
          ["Discover events", "Search with filters by place, date and price."],
          ["By category", "Music, nightlife, business, culture, theatre, cinema and more."],
          ["Publish an event", "A direct entry point for organisers."],
          ["Register attendees", "Sign participants up for events."],
          ["Organiser area", "Events managed by the people who run them."],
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
        tagline: "Moçambique inteiro nas notícias, num só lugar.",
        challenge: "As notícias sobre o país estão espalhadas por muitos sites. Acompanhá-las obriga a saltar de página em página.",
        overview: "O Índico Diário junta-as, organiza-as por temas e leva o leitor sempre ao artigo original.",
        features: [
          ["Tudo por temas", "Política, Economia, Desporto, Saúde, Cultura e Tecnologia."],
          ["Encontrar depressa", "Pesquisa e filtro por data."],
          ["Ver, além de ler", "Vídeos da TVM e da STV Notícias, com os canais na televisão."],
          ["Ler depois e partilhar", "Notícias guardadas no navegador e partilha por WhatsApp, Facebook ou ligação."],
          ["À sua maneira", "Português ou inglês, tema claro, escuro ou automático."],
          ["Privacidade", "Sem registo, publicidade ou ferramentas de estatística."],
          ["Feito para aguentar", "Cache de 4 horas para respeitar o limite da API de notícias."],
          ["Pronto a ser encontrado", "SEO, dados estruturados, sitemap e cabeçalhos de segurança."],
        ],
      },
      en: {
        tagline: "All of Mozambique's news, in one place.",
        challenge: "News about the country is scattered across many websites. Following it means jumping from page to page.",
        overview: "Índico Diário gathers it, organises it by topic and always takes readers to the original article.",
        features: [
          ["Organised by topic", "Politics, Economy, Sport, Health, Culture and Technology."],
          ["Find it fast", "Search and date filter."],
          ["Watch, not only read", "TVM and STV Notícias videos, with their TV channels."],
          ["Save and share", "Stories saved in the browser and sharing via WhatsApp, Facebook or link."],
          ["Your way", "Portuguese or English, light, dark or automatic theme."],
          ["Privacy", "No sign-up, advertising or analytics."],
          ["Built to last", "4-hour caching to respect the news API limit."],
          ["Ready to be found", "SEO, structured data, sitemap and security headers."],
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
        tagline: "Chegue ao exame de condução já habituado às perguntas.",
        challenge: "Ler a matéria não chega: é preciso treinar a responder, com o relógio a contar.",
        overview: "O DriveTest simula exames e testes no navegador, sem backend, e mostra o resultado no fim.",
        features: [
          ["256 perguntas", "Distribuídas por 11 exames e testes."],
          ["Contra o relógio", "Cronómetro durante a prova."],
          ["Aprender com as respostas", "Perguntas de escolha múltipla com correcção."],
          ["Sempre a saber onde está", "Navegação entre perguntas e progresso em tempo real."],
          ["Nota no fim", "Resumo com a pontuação."],
          ["Repetir sem limite", "Cada teste pode ser refeito."],
        ],
      },
      en: {
        tagline: "Walk into your driving exam already used to the questions.",
        challenge: "Reading the material is not enough: you need to practise answering with the clock running.",
        overview: "DriveTest simulates exams and tests in the browser, with no backend, and shows the result at the end.",
        features: [
          ["256 questions", "Across 11 exams and tests."],
          ["Against the clock", "A timer runs during the test."],
          ["Learn from answers", "Multiple-choice questions with correction."],
          ["Always know where you are", "Question navigation and live progress."],
          ["Score at the end", "A summary with your result."],
          ["Unlimited retries", "Every test can be taken again."],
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
        tagline: "Mensagens que só o destinatário deve ler.",
        challenge: "Enviar uma mensagem é fácil. Garantir que vai cifrada e saber com quem se fala é outra história.",
        overview: "O SecureMessaging combina criptografia híbrida e certificados digitais, com API em Spring Boot e interface em React.",
        features: [
          ["Criptografia híbrida", "RSA-2048 para as chaves e AES-256 para os dados."],
          ["Identidade com certificados", "Certificados X.509 e pedidos CSR."],
          ["Troca de chaves", "Diffie-Hellman."],
          ["Em tempo real", "Mensagens por WebSocket."],
          ["Acesso autenticado", "Sessões com JWT."],
          ["Para programadores", "API documentada com Swagger e testes de criptografia."],
        ],
      },
      en: {
        tagline: "Messages only the recipient should read.",
        challenge: "Sending a message is easy. Making sure it travels encrypted and knowing who you are talking to is another story.",
        overview: "SecureMessaging combines hybrid encryption and digital certificates, with a Spring Boot API and a React interface.",
        features: [
          ["Hybrid encryption", "RSA-2048 for keys and AES-256 for data."],
          ["Certificate-based identity", "X.509 certificates and CSR requests."],
          ["Key exchange", "Diffie-Hellman."],
          ["Real time", "Messages over WebSocket."],
          ["Authenticated access", "JWT sessions."],
          ["For developers", "Swagger-documented API and cryptography tests."],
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
        tagline: "Vender ao balcão e saber o que há em stock.",
        challenge: "Numa loja de roupa, o mesmo artigo existe em várias cores e tamanhos. Sem controlo, o stock perde-se de vista.",
        overview: "O VestPro junta ponto de venda e gestão de stock numa aplicação Windows para lojas de vestuário e perfumaria.",
        features: [
          ["Variações sem confusão", "Categorias, marcas, cores, tamanhos e variações."],
          ["Venda completa", "Clientes, vendas e pagamentos."],
          ["Stock sob controlo", "Operações de stock registadas."],
          ["O negócio à vista", "Dashboard e relatórios de vendas."],
          ["Gestor e Vendedor", "Perfis distintos e palavras-passe em hash."],
          ["Dados na própria loja", "Base de dados SQLite local."],
        ],
      },
      en: {
        tagline: "Sell at the counter and know what is in stock.",
        challenge: "In a clothing shop, one item comes in many colours and sizes. Without control, stock gets lost from view.",
        overview: "VestPro brings point of sale and stock management together in a Windows app for clothing and perfume shops.",
        features: [
          ["Variants made clear", "Categories, brands, colours, sizes and variants."],
          ["The whole sale", "Customers, sales and payments."],
          ["Stock under control", "Stock operations recorded."],
          ["Business at a glance", "Sales dashboard and reports."],
          ["Manager and Seller", "Separate roles and hashed passwords."],
          ["Data stays in the shop", "Local SQLite database."],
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
        tagline: "Da compra ao fornecedor até à venda: a loja num painel.",
        challenge: "Gerir uma loja de electrónicos é acompanhar ao mesmo tempo o que se compra, o que se vende e o que resta.",
        overview: "Um sistema de gestão com API em Spring Boot e interface em React. As aprovações e os relatórios estão em desenvolvimento.",
        features: [
          ["Produtos", "Registo, edição e pesquisa."],
          ["Vendas", "Criação e acompanhamento."],
          ["Compras com aprovação", "Pedidos com fluxo de aprovação."],
          ["Inventário", "Controlo de stock."],
          ["Equipa", "Gestão de utilizadores e acesso com JWT."],
          ["Números", "Relatórios e gráficos."],
        ],
      },
      en: {
        tagline: "From supplier purchase to sale: the store in one panel.",
        challenge: "Running an electronics store means tracking what is bought, what is sold and what is left, all at once.",
        overview: "A management system with a Spring Boot API and a React interface. Approvals and reports are in progress.",
        features: [
          ["Products", "Create, edit and search."],
          ["Sales", "Create and track."],
          ["Purchases with approval", "Orders with an approval workflow."],
          ["Inventory", "Stock control."],
          ["Team", "User management and JWT access."],
          ["Numbers", "Reports and charts."],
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
        tagline: "Do PDF digitalizado ao Word, sem voltar a escrever.",
        challenge: "Um documento digitalizado é uma imagem: não dá para copiar nem corrigir o texto.",
        overview: "Esta aplicação desktop lê cada página com OCR em português e guarda o texto num documento Word.",
        features: [
          ["Escolher e converter", "O PDF é seleccionado numa interface gráfica."],
          ["Português", "OCR no idioma português, página a página."],
          ["Acompanhar", "Mostra a página em processamento."],
          ["Pronto a editar", "Exportação para DOCX."],
        ],
      },
      en: {
        tagline: "From scanned PDF to Word, without retyping.",
        challenge: "A scanned document is an image: you cannot copy or fix its text.",
        overview: "This desktop app reads each page with Portuguese OCR and saves the text as a Word document.",
        features: [
          ["Pick and convert", "Choose the PDF in a graphical interface."],
          ["Portuguese", "Portuguese-language OCR, page by page."],
          ["Follow along", "Shows the page being processed."],
          ["Ready to edit", "DOCX export."],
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