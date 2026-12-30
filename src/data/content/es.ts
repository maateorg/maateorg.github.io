import type { Content } from './types';

export const es: Content = {
  meta: {
    title: 'Mateo Rama García · Datos e IA',
    description:
      'Mateo Rama García, estudiante de Matemáticas e Ingeniería Informática del Software en la Universidad de Oviedo, trabaja en análisis de datos e IA.',
  },
  nav: { about: 'Sobre mí', experience: 'Experiencia', projects: 'Proyectos', education: 'Formación', skills: 'Habilidades', certifications: 'Certificaciones', contact: 'Contacto' },
  ui: { switchLang: 'View in English', light: 'Claro', dark: 'Oscuro', scroll: 'Desliza', more: 'Ver más', close: 'Cerrar' },
  hero: { name: 'Mateo Rama García', tagline: 'Matemáticas e Ingeniería del Software\u00a0\u00a0·\u00a0\u00a0Datos e IA' },
  about: {
    title: 'Un poco sobre mí',
    lead: 'Estudio el doble grado de Matemáticas e Ingeniería Informática del Software (PCEO). Me gusta tener los dos lados: entender las matemáticas detrás de un modelo y saber programarlo de verdad.',
    body: 'Desde enero de 2026 compagino mis estudios con un trabajo a media jornada, desarrollando soluciones de IA: inicialmente con un contrato en prácticas y posteriormente con uno indefinido.',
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
        when: 'Enero 2026 – actualidad',
        title: 'Desarrollador de software, IA y backend · AcuPet Health S.L.',
        text: 'Desarrollo modelos de IA para los productos de la empresa y los servicios de backend alrededor de ellos, y gestiono una de nuestras máquinas virtuales',
        tags: ['Python', 'PostgreSQL', 'Dart', 'Máquinas virtuales'],
      },
    ],
  },
  projects: {
    title: 'Proyectos destacados',
    intro: 'En cada uno cuento el contexto y lo que hice.',
    items: [
      {
        title: 'MathTexpedia\u00a0\u00a0·\u00a0\u00a0Apuntes y herramientas',
        paragraphs: [
          'Web gratuita, hecha por y para estudiantes de la Universidad de Oviedo, con apuntes, cuestionarios, herramientas interactivas y artículos de Matemáticas e Informática.',
          'Colaboro escribiendo apuntes y desarrollando nuevas funcionalidades, como herramientas interactivas para distintas asignaturas. El código lo desarrollamos con ayuda de Claude Code.',
        ],
        tags: ['Next.js', 'React', 'TypeScript', 'LaTeX', 'Claude Code'],
        links: [{ label: 'Visitar la web', href: 'https://mathtexpedia.es/' }, { label: 'Repositorio', href: 'https://github.com/PabloGarPe/latexmathpedia' }],
        video: {
          src: '/media/mathtexpedia.mp4',
          poster: '/media/mathtexpedia.jpg',
          caption: 'Recorrido por la web: portada, herramientas, gráfica de funciones y derivadas paso a paso.',
        },
      },
      {
        title: 'Study Panel\u00a0\u00a0·\u00a0\u00a0Complemento para Anki',
        paragraphs: [
          'Complemento de código abierto para Anki orientado a exámenes: objetivo diario de tarjetas, predicción de cuánto recordarás el día del examen (FSRS), carga de repasos simulada (Monte Carlo), avance de cada mazo, puntos débiles y Pomodoro, en cinco idiomas.',
          'Tiene tests e integración continua, y una versión publicada para instalar.',
        ],
        tags: ['Python', 'Anki', 'Qt', 'SQL', 'GitHub Actions'],
        links: [{ label: 'Repositorio', href: 'https://github.com/maateorg/anki-study-panel' }, { label: 'Descargar', href: 'https://github.com/maateorg/anki-study-panel/releases/latest' }],
        images: [
          { src: '/media/anki-main.png', caption: 'Pantalla principal: lo que toca hoy en cada examen.', width: 1000, height: 1420 },
          { src: '/media/anki-exam.png', caption: 'Detalle de un examen', width: 840, height: 256 },
          { src: '/media/anki-stats.png', caption: 'Estadísticas', width: 840, height: 942 },
          { src: '/media/anki-deck.png', caption: 'Detalle de un mazo', width: 840, height: 710 },
        ],
      },
      {
        title: 'DXC AI Hackathon 2023\u00a0\u00a0·\u00a0\u00a01.er puesto',
        paragraphs: [
          'Hackathon de IA de un día en las oficinas de DXC Technology en Avilés, organizado con la Cátedra DXC de la Universidad de Oviedo el 7 de octubre de 2023. El reto: convertir una idea de IA en una solución para los servicios de Modern Workplace de DXC.',
          'Nuestra solución ganadora: un modelo que detecta las quejas de clientes  entre incidencias y peticiones de servicio, con una probabilidad de acierto superior al 99,5 %.',
        ],
        tags: ['IA', 'Machine learning', 'Clasificación', '1.er premio'],
        links: [{ label: 'Sobre el evento', href: 'https://catedradxc.org/dxc-ai-hackathon-2023-%F0%9F%9A%80' }],
      },
      {
        title: 'Novex\u00a0\u00a0·\u00a0\u00a0Scrum en la práctica',
        paragraphs: [
          'El objetivo de esta asignatura "Ingeniería del Proceso del Software", era el propio proceso: entregar software como un equipo Scrum real.',
          'Cuatro personas, tres sprints. Cada sprint tuvo su planificación: un backlog de historias de usuario organizado con story mapping, una revisión con un incremento y una retrospectiva. Cada historia de usuario tenía su propia rama y solo llegaba a la rama principal mediante una pull request revisada por el equipo, con integración continua.',
          'Mi papel: desarrollador en los tres sprints. En el sprint I, la solicitud de permisos y vacaciones y la consulta de disponibilidad de los empleados; en los sprints II y III, instalaciones y reservas. Todo con una reunión presencial del equipo cada semana y una retrospectiva al final de cada sprint.',
          'El producto: una aplicación web para gestionar un club deportivo, con reservas, cursos, personal, mantenimiento, facturación y auditoría, hecha con Java y Spring Boot.',
        ],
        tags: ['Scrum', 'Sprints', 'Historias de usuario', 'Story mapping', 'Revisión de código', 'CI · GitHub Actions', 'Java · Spring Boot'],
        links: [{ label: 'Repositorio del equipo', href: 'https://github.com/fersuarezz/Novex' }],
        video: {
          src: '/media/novex.mp4',
          poster: '/media/novex.jpg',
          caption: 'Recorrido por la aplicación con datos de ejemplo: mapa, reservas, ausencias, disponibilidad del personal y panel de indicadores.',
        },
      },
      {
        title: 'Hackathon TalentUO 2025\u00a0\u00a0·\u00a0\u00a0Reto Agrolinera',
        paragraphs: [
          'Hackathon de dos días en la Universidad de Oviedo (9 y 10 de octubre de 2025) en el que equipos multidisciplinares de estudiantes trabajaron en retos reales de innovación propuestos por empresas y ligados a los Objetivos de Desarrollo Sostenible.',
          'Nuestro equipo abordó el reto de Agrolinera: un gemelo digital para la gestión de purines, para convertir un problema real de las ganaderías en algo que se puede monitorizar y planificar.',
          'Fue un trabajo en equipo: participé en el diseño de la solución y en la parte de datos y modelado.',
        ],
        tags: ['Gemelo digital', 'Sostenibilidad', 'Agritech', 'Trabajo en equipo'],
        links: [{ label: 'Sobre el evento', href: 'https://www.unioviedo.es/talentuo/mapaemprendimiento/hackathon-talentuo-2025/' }],
      },
    ],
    note: '',
    all: {
      title: 'Todos los proyectos',
      intro: 'Todos los repositorios públicos de mi GitHub, actualizados automáticamente cada vez que se genera la web.',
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
        text: 'Universidad de Oviedo. Actualmente en 4º curso.',
      },
      {
        when: 'Sept. 2026 – actualidad',
        title: 'Representante de estudiantes',
        text: 'Delegación de Estudiantes (Escuela de Ingeniería Informática) y Consejo de Estudiantes de la Facultad de Ciencias. Miembro de las comisiones de docencia del PCEO, del Grado en Ingeniería Informática y de la Facultad de Ciencias.',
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
        title: 'Idiomas ·  Cambridge C1 Advanced',
        text: 'Español nativo. Inglés C1. Francés: 4 años como primera lengua extranjera en el instituto.',
      },
    ],
  },
  skills: {
    title: 'Habilidades',
    groups: [
      { title: 'Con soltura', items: ['Java', 'SQL', 'PostgreSQL', 'Git/GitHub', 'Scrum'] },
      { title: 'Nivel intermedio', items: ['Python', 'Dart', 'Flutter', 'Spring Boot', 'JUnit', 'Mockito', 'Maven', 'pandas', 'scikit-learn', 'R', 'C', 'C++', 'Docker', 'Linux', 'GitHub Actions'] },
      { title: 'Conocimientos básicos', items: ['PyTorch', 'Power BI', 'Azure (Data Fundamentals)'] },
      { title: 'Matemáticas', items: ['Estadística y probabilidad', 'Álgebra lineal', 'Métodos numéricos', 'Optimización'] },
    ],
  },
  certifications: {
    title: 'Certificaciones',
    items: [
      {
        when: 'Jul. 2026',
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
    text: 'Abierto a prácticas, investigación y ofertas de trabajo en datos e IA.',
    location: 'Oviedo, Asturias, España',
  },
};
