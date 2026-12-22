import type { Content } from './types';

export const en: Content = {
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
    lead: "I'm studying the double degree in Mathematics and Software Engineering (PCEO). I like having both sides: understanding the maths behind a model and actually being able to build it.",
    body: "Since January 2026 I've been working part-time alongside my degree — I started as an intern at a company that builds AI solutions, and a few months in they offered me a permanent contract. Down the line I'd like to end up working with large-scale scientific data, physics or genomics, that kind of thing.",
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
