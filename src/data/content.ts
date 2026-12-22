/**
 * All the text on the site lives here, in English and Spanish.
 * Text wrapped in [[double brackets]] is a placeholder: it is shown
 * highlighted so it is easy to spot and fill in before publishing.
 */

export type Lang = 'en' | 'es';

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  paragraphs: string[];
  tags: string[];
  links?: Link[];
}

export interface TimelineItem {
  when: string;
  title: string;
  text: string;
  tags?: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Certification {
  when: string;
  title: string;
  issuer: string;
  href?: string;
}

export interface Content {
  meta: { title: string; description: string };
  nav: { about: string; experience: string; projects: string; education: string; skills: string; certifications: string; contact: string };
  ui: { switchLang: string; light: string; dark: string; scroll: string };
  hero: { name: string; tagline: string };
  about: {
    title: string;
    lead: string;
    body: string;
    facts: { value: string; label: string }[];
    cta: { projects: string; cv: string };
  };
  experience: { title: string; items: TimelineItem[] };
  projects: {
    title: string;
    intro: string;
    items: Project[];
    note: string;
    all: { title: string; intro: string; empty: string; github: string; site: string };
  };
  education: { title: string; items: TimelineItem[] };
  skills: { title: string; groups: SkillGroup[] };
  certifications: { title: string; items: Certification[] };
  contact: { title: string; text: string; location: string };
}

export const profile = {
  name: 'Mateo Rama García',
  github: 'https://github.com/maateorg',
  linkedin: 'https://www.linkedin.com/in/mateo-rama-garc%C3%ADa/',
  email: 'mateoramagarcia@gmail.com',
  cv: { en: '/cv.pdf', es: '/cv-es.pdf' },
};

const en: Content = {
  meta: {
    title: 'Mateo Rama García · Data & AI',
    description:
      'Mateo Rama García, Mathematics & Software Engineering student at the University of Oviedo working on data analysis and AI.',
  },
  nav: { about: 'About', experience: 'Experience', projects: 'Projects', education: 'Education', skills: 'Skills', certifications: 'Certifications', contact: 'Contact' },
  ui: { switchLang: 'Ver en español', light: 'Light', dark: 'Dark', scroll: 'Scroll' },
  hero: { name: 'Mateo Rama García', tagline: 'Mathematics & Software Engineering\u00a0\u00a0·\u00a0\u00a0Data and AI' },
  about: {
    title: 'A bit about me',
    lead: 'I study the PCEO double degree (Mathematics + Software Engineering), which gives me the rigour to understand why a model works and the engineering to put it to work.',
    body: "Since January 2026 I've worked part-time alongside my degree, building AI solutions — I started as an intern and was later hired on a permanent contract. Longer term I'd like to point these skills at large-scale scientific data: physics, genomics, climate, that kind of scale.",
    facts: [
      { value: '2', label: 'Degrees in parallel: Mathematics and Software Engineering' },
      { value: 'C1', label: 'Cambridge English' },
      { value: '1st', label: 'DXC AI Hackathon 2023' },
    ],
    cta: { projects: 'See projects', cv: 'Download CV' },
  },
  experience: {
    title: 'Experience',
    items: [
      {
        when: 'Jan 2026 – present',
        title: 'Software Developer, AI & backend · AcuPet Health S.L.',
        text: "I develop AI models for the company's products and the backend services around them, and I manage one of our virtual machines — we also run on other contracted services.",
        tags: ['Python', 'PostgreSQL', 'Dart', 'Virtual machines'],
      },
    ],
  },
  projects: {
    title: 'Selected projects',
    intro: "For each one: the problem, what I did about it, and how it turned out.",
    items: [
      {
        title: 'DXC AI Hackathon 2023\u00a0\u00a0·\u00a0\u00a01st place',
        paragraphs: [
          "One-day AI hackathon at DXC Technology's offices in Avilés, run with the University of Oviedo's DXC Chair on 7 October 2023. The challenge: turn an AI idea into a working solution for DXC's Modern Workplace services.",
          'Our winning solution: a model that detects customer complaints hidden among IT incidents and service requests, identifying them with a probability above 99.5%.',
        ],
        tags: ['AI', 'Machine learning', 'Classification', '1st prize'],
        links: [{ label: 'About the event', href: 'https://catedradxc.org/dxc-ai-hackathon-2023-%F0%9F%9A%80' }],
      },
      {
        title: 'Novex\u00a0\u00a0·\u00a0\u00a0Scrum in practice',
        paragraphs: [
          'The goal of this course, Introduction to the Software Process, was the process itself: delivering software as a real Scrum team.',
          'Four people, three sprints. Each sprint had planning, a prioritised backlog of user stories organised with story mapping, a review with a working increment and a retrospective. Every user story had its own branch and reached the main line only through a pull request reviewed by the team, with CI running the full test suite on each push.',
          'My role: developer across all three sprints. In sprint I, staff leave and holiday requests and the employee availability view; in sprints II and III, facilities and bookings. All with an in-person team meeting every week and a retrospective at the end of each sprint.',
          'The product: a web app to run a sports club, covering bookings, courses, staff, maintenance, billing and auditing, built with Java and Spring Boot.',
        ],
        tags: ['Scrum', 'Sprints', 'User stories', 'Story mapping', 'Code review', 'CI · GitHub Actions', 'Java · Spring Boot'],
        links: [{ label: 'Team repository', href: 'https://github.com/fersuarezz/Novex' }],
      },
      {
        title: 'Hackathon TalentUO 2025\u00a0\u00a0·\u00a0\u00a0Agrolinera challenge',
        paragraphs: [
          'Two-day hackathon at the University of Oviedo (9–10 October 2025) where multidisciplinary student teams worked on real innovation challenges set by companies, linked to the Sustainable Development Goals.',
          "Our team took on Agrolinera's challenge: a digital twin for managing livestock slurry, turning a real headache for farmers into something you can actually monitor and plan around.",
        ],
        tags: ['Digital twin', 'Sustainability', 'Agritech', 'Teamwork'],
        links: [{ label: 'About the event', href: 'https://www.unioviedo.es/talentuo/mapaemprendimiento/hackathon-talentuo-2025/' }],
      },
    ],
    note: '',
    all: {
      title: 'All projects',
      intro: 'Every public repository on my GitHub, updated automatically each time the site is built.',
      empty: "Nothing else public yet — in the meantime, here's my GitHub.",
      github: 'View GitHub profile',
      site: 'Live',
    },
  },
  education: {
    title: 'Education and awards',
    items: [
      {
        when: '2023 – present',
        title: 'Double degree in Mathematics and Software Engineering (PCEO)',
        text: 'University of Oviedo. Currently in 4th year.',
      },
      {
        when: '2022',
        title: 'Winner, Survey and Experiment Incubator (Asturias)',
        text: 'A regional school science-fair contest. I represented IES Nº 5 de Avilés with a project on bias in machine-learning image classification, using different professions as the case study.',
      },
      { when: '2023', title: 'Winner, DXC AI Hackathon (Avilés)', text: 'One-day AI hackathon at DXC Technology with the University of Oviedo\'s DXC Chair. First place with a model that detects customer complaints among IT incidents.' },
      {
        when: '2023',
        title: 'Bachillerato with Matrícula de Honor',
        text: 'Highest distinction in the Spanish upper-secondary diploma.',
      },
      {
        when: '2024',
        title: 'Languages · Cambridge C1 Advanced',
        text: 'Spanish native. English C1. French: four years as first foreign language at school.',
      },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      { title: 'Data & AI', items: ['Python', 'PostgreSQL · SQL', 'pandas', 'R', 'Power BI', 'scikit-learn', 'PyTorch'] },
      { title: 'Mathematics', items: ['Statistics and probability', 'Linear algebra', 'Numerical methods', 'Optimisation'] },
      { title: 'Software', items: ['Java · Spring Boot', 'Dart · Flutter', 'C · C++', 'Git and code review', 'Testing · JUnit · Mockito', 'Scrum', 'Docker'] },
    ],
  },
  certifications: {
    title: 'Certifications',
    items: [
      {
        when: '',
        title: 'Microsoft Certified: Azure Data Fundamentals',
        issuer: 'Microsoft · verified on Credly',
        href: 'https://www.credly.com/badges/a918d2bc-ff2f-4f7f-8823-1f6b9206b278',
      },
      {
        when: 'Apr 2025',
        title: 'Data Engineering Fundamentals',
        issuer: 'Platzi',
        href: 'https://platzi.com/p/mateorama05/curso/5514-course/diploma/detalle/',
      },
      {
        when: 'Apr 2025',
        title: 'Data Visualization for BI',
        issuer: 'Platzi',
        href: 'https://platzi.com/p/mateorama05/curso/11124-course/diploma/detalle/',
      },
      {
        when: 'Apr 2025',
        title: 'Data Ethics and Handling for Data Science and AI',
        issuer: 'Platzi',
        href: 'https://platzi.com/p/mateorama05/curso/3156-course/diploma/detalle/',
      },
      {
        when: 'Jan 2024',
        title: 'C1 Advanced',
        issuer: 'Cambridge English',
      },
    ],
  },
  contact: {
    title: "Let's talk",
    text: 'Open to job offers in data and AI.',
    location: 'Asturias, Spain',
  },
};

const es: Content = {
  meta: {
    title: 'Mateo Rama García · Datos e IA',
    description:
      'Mateo Rama García, estudiante de Matemáticas e Ingeniería Informática del Software en la Universidad de Oviedo, trabaja en análisis de datos e IA.',
  },
  nav: { about: 'Sobre mí', experience: 'Experiencia', projects: 'Proyectos', education: 'Formación', skills: 'Habilidades', certifications: 'Certificaciones', contact: 'Contacto' },
  ui: { switchLang: 'View in English', light: 'Claro', dark: 'Oscuro', scroll: 'Desliza' },
  hero: { name: 'Mateo Rama García', tagline: 'Matemáticas e Ingeniería del Software\u00a0\u00a0·\u00a0\u00a0Datos e IA' },
  about: {
    title: 'Un poco sobre mí',
    lead: 'Estudio el doble grado PCEO (Matemáticas + Ingeniería Informática del Software), que me da el rigor para entender por qué funciona un modelo y la ingeniería para ponerlo a funcionar.',
    body: 'Desde enero de 2026 trabajo a media jornada mientras estudio, desarrollando soluciones de IA: empecé en prácticas y después me hicieron contrato indefinido. A más largo plazo me gustaría aplicar esto a datos científicos a gran escala: física, genómica, clima, esa escala.',
    facts: [
      { value: '2', label: 'Grados en paralelo: Matemáticas e Ingeniería del Software' },
      { value: 'C1', label: 'Cambridge English' },
      { value: '1.º', label: 'DXC AI Hackathon 2023' },
    ],
    cta: { projects: 'Ver proyectos', cv: 'Descargar CV' },
  },
  experience: {
    title: 'Experiencia',
    items: [
      {
        when: 'Ene 2026 – actualidad',
        title: 'Desarrollador de software, IA y backend · AcuPet Health S.L.',
        text: 'Desarrollo modelos de IA para los productos de la empresa y los servicios de backend alrededor de ellos, y gestiono una de nuestras máquinas virtuales — también usamos otros servicios contratados.',
        tags: ['Python', 'PostgreSQL', 'Dart', 'Máquinas virtuales'],
      },
    ],
  },
  projects: {
    title: 'Proyectos destacados',
    intro: 'En cada uno cuento el problema, qué hice y cómo salió.',
    items: [
      {
        title: 'DXC AI Hackathon 2023\u00a0\u00a0·\u00a0\u00a01.er puesto',
        paragraphs: [
          'Hackathon de IA de un día en las oficinas de DXC Technology en Avilés, organizado con la Cátedra DXC de la Universidad de Oviedo el 7 de octubre de 2023. El reto: convertir una idea de IA en una solución para los servicios de Modern Workplace de DXC.',
          'Nuestra solución ganadora: un modelo que detecta las quejas de clientes ocultas entre incidencias y peticiones de servicio, con una probabilidad de acierto superior al 99,5 %.',
        ],
        tags: ['IA', 'Machine learning', 'Clasificación', '1.er premio'],
        links: [{ label: 'Sobre el evento', href: 'https://catedradxc.org/dxc-ai-hackathon-2023-%F0%9F%9A%80' }],
      },
      {
        title: 'Novex\u00a0\u00a0·\u00a0\u00a0Scrum en la práctica',
        paragraphs: [
          'El objetivo de esta asignatura, Introducción al Proceso del Software, era el propio proceso: entregar software como un equipo Scrum real.',
          'Cuatro personas, tres sprints. Cada sprint tuvo su planificación, un backlog priorizado de historias de usuario organizado con story mapping, una revisión con un incremento funcionando y una retrospectiva. Cada historia de usuario tenía su propia rama y solo llegaba a la rama principal mediante una pull request revisada por el equipo, con integración continua ejecutando todas las pruebas en cada push.',
          'Mi papel: desarrollador en los tres sprints. En el sprint I, la solicitud de permisos y vacaciones y la consulta de disponibilidad de los empleados; en los sprints II y III, instalaciones y reservas. Todo con una reunión presencial del equipo cada semana y una retrospectiva al final de cada sprint.',
          'El producto: una aplicación web para gestionar un club deportivo, con reservas, cursos, personal, mantenimiento, facturación y auditoría, hecha con Java y Spring Boot.',
        ],
        tags: ['Scrum', 'Sprints', 'Historias de usuario', 'Story mapping', 'Revisión de código', 'CI · GitHub Actions', 'Java · Spring Boot'],
        links: [{ label: 'Repositorio del equipo', href: 'https://github.com/fersuarezz/Novex' }],
      },
      {
        title: 'Hackathon TalentUO 2025\u00a0\u00a0·\u00a0\u00a0Reto Agrolinera',
        paragraphs: [
          'Hackathon de dos días en la Universidad de Oviedo (9 y 10 de octubre de 2025) en el que equipos multidisciplinares de estudiantes trabajaron en retos reales de innovación propuestos por empresas y ligados a los Objetivos de Desarrollo Sostenible.',
          'Nuestro equipo abordó el reto de Agrolinera: un gemelo digital para la gestión de purines, para convertir un problema real de las ganaderías en algo que se puede monitorizar y planificar.',
        ],
        tags: ['Gemelo digital', 'Sostenibilidad', 'Agritech', 'Trabajo en equipo'],
        links: [{ label: 'Sobre el evento', href: 'https://www.unioviedo.es/talentuo/mapaemprendimiento/hackathon-talentuo-2025/' }],
      },
    ],
    note: '',
    all: {
      title: 'Todos los proyectos',
      intro: 'Todos los repositorios públicos de mi GitHub, actualizados automáticamente cada vez que se genera la web.',
      empty: 'Aún no tengo más repos públicos. Mientras tanto, aquí está mi GitHub.',
      github: 'Ver perfil de GitHub',
      site: 'Web',
    },
  },
  education: {
    title: 'Formación y premios',
    items: [
      {
        when: '2023 – actualidad',
        title: 'Doble grado en Matemáticas e Ingeniería Informática del Software (PCEO)',
        text: 'Universidad de Oviedo. Actualmente en 4.º curso.',
      },
      {
        when: '2022',
        title: 'Ganador de la Incubadora de Sondeos y Experimentos (Asturias)',
        text: 'Concurso regional de ciencia para estudiantes de secundaria. Representé al IES Nº 5 de Avilés con un proyecto sobre sesgos en la clasificación de imágenes por machine learning, usando distintas profesiones como caso de estudio.',
      },
      { when: '2023', title: 'Ganador del DXC AI Hackathon (Avilés)', text: 'Hackathon de IA de un día en DXC Technology con la Cátedra DXC de la Universidad de Oviedo. Primer puesto con un modelo que detecta quejas de clientes entre incidencias.' },
      {
        when: '2023',
        title: 'Bachillerato con Matrícula de Honor',
        text: 'Máxima distinción en el bachillerato.',
      },
      {
        when: '2024',
        title: 'Idiomas · Cambridge C1 Advanced',
        text: 'Español nativo. Inglés C1. Francés: 4 años como primera lengua extranjera en el instituto.',
      },
    ],
  },
  skills: {
    title: 'Habilidades',
    groups: [
      { title: 'Datos e IA', items: ['Python', 'PostgreSQL · SQL', 'pandas', 'R', 'Power BI', 'scikit-learn', 'PyTorch'] },
      { title: 'Matemáticas', items: ['Estadística y probabilidad', 'Álgebra lineal', 'Métodos numéricos', 'Optimización'] },
      { title: 'Software', items: ['Java · Spring Boot', 'Dart · Flutter', 'C · C++', 'Git y revisión de código', 'Pruebas · JUnit · Mockito', 'Scrum', 'Docker'] },
    ],
  },
  certifications: {
    title: 'Certificaciones',
    items: [
      {
        when: '',
        title: 'Microsoft Certified: Azure Data Fundamentals',
        issuer: 'Microsoft · verificado en Credly',
        href: 'https://www.credly.com/badges/a918d2bc-ff2f-4f7f-8823-1f6b9206b278',
      },
      {
        when: 'Abr. 2025',
        title: 'Fundamentos de Ingeniería de Datos',
        issuer: 'Platzi',
        href: 'https://platzi.com/p/mateorama05/curso/5514-course/diploma/detalle/',
      },
      {
        when: 'Abr. 2025',
        title: 'Visualización de Datos para BI',
        issuer: 'Platzi',
        href: 'https://platzi.com/p/mateorama05/curso/11124-course/diploma/detalle/',
      },
      {
        when: 'Abr. 2025',
        title: 'Ética y Manejo de Datos para Data Science e Inteligencia Artificial',
        issuer: 'Platzi',
        href: 'https://platzi.com/p/mateorama05/curso/3156-course/diploma/detalle/',
      },
      {
        when: 'Ene. 2024',
        title: 'C1 Advanced',
        issuer: 'Cambridge English',
      },
    ],
  },
  contact: {
    title: 'Hablemos',
    text: 'Abierto a ofertas de trabajo en datos e IA.',
    location: 'Asturias, España',
  },
};

export const content: Record<Lang, Content> = { en, es };
