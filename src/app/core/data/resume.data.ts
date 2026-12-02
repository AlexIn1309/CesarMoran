import type { Education, Experience, Profile, Technology } from '../models/resume.models';

// Edita aquí tus datos. Los campos vacíos se muestran como pendientes, sin enlaces ficticios.
export const profile: Profile = {
  name: 'César Moran',
  email: 'moran.graciano.cesar@gmail.com',
  phone: '+52 56 5912 2914',
  linkedin: 'https://www.linkedin.com/in/césar-alejandro-morán-graciano-065858292',
  github: 'https://github.com/AlexIn1309',
  repositories: [
    {
      name: 'Restaurantes Backend',
      description: 'Backend Restaurantes administración de pedidos',
      url: 'https://github.com/AlexIn1309/tlacualcalli-bend/tree/main',
    },
    {
      name: 'Reconocimiento Facial Asistencia Empleados',
      description: 'Empleados en Obra Registran Asistencia y adminstración de varias construcciones',
      url: 'https://github.com/AlexIn1309/skyscraper-bend',
    },
  ],
};

export const experiences: Experience[] = [
  {
    company: 'SEIPCON',
    role: 'Desarrollador Backend',
    period: '2024 — 2026',
    icon: '{ }',
    color: '#bca2ff',
    tools: ['Typescript', 'AWS', 'Web API'],
    summary: 'Desarrollo de APIs',
    problem:
      'Solucioné la ineficiencia en la entrega de las capacitaciones de persona a persona automatizando su proceso a través del sistema implementado de capacitación.',
    images: ['', ''],
  },
  {
    company: 'INTECO',
    role: 'Consultor de Proyectos',
    period: '2023 — 2024',
    icon: '⌘',
    color: '#65dfd2',
    tools: [],
    summary: 'Consultoría de proyectos.',
    problem:
      'Desarrollé sistemas empresariales a la medida en PHP y JavaScript bajo arquitectura MVC y Programación Orientada a Objetos / POO.',
    images: ['', ''],
  },
  {
    company: 'SILOS TYSA',
    role: 'Desarrollador SQL',
    period: '2022 — 2023',
    icon: '▤',
    color: '#f9bf70',
    tools: ['SQL'],
    summary: 'Desarrollo con SQL.',
    problem: 'Diseñé e implementé consultas y estructuras de datos en MySQL y SQL Server para resolver requerimientos operativos del negocio.',
    images: ['', ''],
  },
];

export const technologies: Technology[] = [
  {
    name: 'TypeScript',
    icon: 'TS',
    category: 'LENGUAJE',
    color: '#75baff',
    detail: 'Desarrollo con TypeScript. Experiencia adicional con AWS y Serverless Framework.',
  },
  {
    name: 'Web API',
    icon: '{↔}',
    category: 'BACKEND',
    color: '#70d6ee',
    detail: 'Construcción de APIs y comunicación entre aplicaciones.',
  },
  {
    name: 'SQL',
    icon: '▤',
    category: 'BASE DE DATOS',
    color: '#f4be76',
    detail: 'Consultas y desarrollo de soluciones con bases de datos relacionales',
  },
  {
    name: 'Angular',
    icon: 'A',
    category: 'FRONTEND',
    color: '#ff859c',
    detail: 'Una herramienta adicional para construir interfaces web por componentes',
  },
  {
    name: 'AWS',
    icon: 'aws',
    category: 'CLOUD',
    color: '#ffbe69',
    detail: 'Experiencia en AWS. LAMBDA, Amazon Aurora, API Gateway',
  },
  {
    name: 'Serverless',
    icon: 'ϟ',
    category: 'FRAMEWORK',
    color: '#ff8b83',
    detail: 'Experiencia con Serverless Framework para proyectos en la nube',
  },
  {
    name: 'DOCKER',
    icon: '🐳',
    category: 'CLOUD',
    color: '#ffbe69',
    detail: 'Levantar servicios en máquinas virutualizadas compartiendo recursos entre varios contenedores',
  },
  {
    name: 'Linux',
    icon: '🐧',
    category: 'CLOUD',
    color: '#ffbe69',
    detail: 'Administración de servicios y configuración de instancias, así como manipulación de recursos',
  },
];

export const education: Education[] = [
  {
    label: 'FORMACIÓN ACADÉMICA',
    title: 'CUCEI',
    subtitle: 'Licenciatura en Tecnologías de la Información',
    detail:
      'Carrera enfocada en el desarrollo, diseño e implementación de proyectos de tecnología, así como su mantenimiento',
    icon: '⌂',
  },
  {
    label: 'FORMACIÓN TECNOLÓGICA',
    title: 'Politécnico de Guadalajara',
    subtitle: 'Tecnologo Profesional en Sistemas Informáticos',
    detail: 'Creación práctica de proyectos de desarrollo de software y mantenimiento de sistemas informáticos',
    icon: '</>',
  },
];

export const softSkills: string[] = [
  'Trabajo en equipo',
  'Comunicación efectiva',
  'Resolución de problemas',
  'Adaptabilidad',
  'Aprendizaje continuo',
  'Organización',
];
