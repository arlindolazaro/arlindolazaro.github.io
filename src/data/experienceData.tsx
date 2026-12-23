export type ExperienceItem = {
  position: { pt: string; en: string };
  company: string;
  period: string;
  location: { pt: string; en: string };
  logo?: string;
  link?: string;
  responsibilities: { pt: string[]; en: string[] };
  techStack: string[];
  type: 'work';
};

export const experiences: ExperienceItem[] = [
  {
    position: {
      pt: 'Desenvolvedor de Sistemas',
      en: 'Systems Developer',
    },
    company: 'Tixa Transportes',
    period: 'Jan 2024 - Jul 2026',
    location: {
      pt: 'Maputo, Moçambique',
      en: 'Maputo, Mozambique',
    },
    type: 'work',
    responsibilities: {
      pt: [
        'Desenvolvimento e optimização de APIs e interfaces web em sistemas empresariais usados por mais de 30 pessoas, aumentando a eficiência do sistema em 20%.',
        'Levantamento de requisitos, implementação e validação de funcionalidades em mais de 10 projectos, entregues dentro do prazo.',
        'Documentação técnica e suporte à manutenção e evolução das aplicações.',
      ],
      en: [
        'Developed and optimised APIs and web interfaces in business systems used by more than 30 people, increasing system efficiency by 20%.',
        'Requirements gathering, implementation and validation of features in more than 10 projects, delivered on time.',
        'Technical documentation and support for maintenance and evolution of the applications.',
      ],
    },
    techStack: [
      'Java',
      'Spring Boot',
      'React',
      'TypeScript',
      'PostgreSQL',
      'REST APIs',
      'Git',
    ],
  },
];