// Edita aquí tus datos. Los campos vacíos se muestran como pendientes, sin enlaces ficticios.
export const profile = {
  name: 'César Moran', email: '', phone: '', linkedin: '',
  repositories: [{ name: 'Repositorio 01', description: 'Agrega un proyecto backend y su enlace de GitHub.', url: '' }, { name: 'Repositorio 02', description: 'Agrega otro proyecto que quieras compartir.', url: '' }],
};
export const experiences = [
  { company: 'SEIPCON', role: 'Desarrollador Backend C#', period: '2024 — 2026', icon: '{ }', color: '#bca2ff', tools: ['C#', '.NET', 'Web API'], summary: 'Desarrollo backend con C#.', problem: 'Agrega aquí el problema que resolviste, tu contribución y los resultados del proyecto.', images: ['', ''] },
  { company: 'INTECO', role: 'Consultor de Proyectos', period: '2023 — 2024', icon: '⌘', color: '#65dfd2', tools: [], summary: 'Consultoría de proyectos.', problem: 'Describe el reto del proyecto, las herramientas utilizadas y la solución que propusiste.', images: ['', ''] },
  { company: 'SILOS TYSA', role: 'Desarrollador SQL', period: '2022 — 2023', icon: '▤', color: '#f9bf70', tools: ['SQL'], summary: 'Desarrollo con SQL.', problem: 'Describe el problema de datos que solucionaste y el impacto de tu trabajo.', images: ['', ''] },
];
export type Experience = typeof experiences[number];
export const technologies = [
  { name: 'C#', icon: 'C#', category: 'LENGUAJE', color: '#bd9aff', detail: 'Mi lenguaje para el desarrollo backend y la lógica de aplicaciones con .NET.' },
  { name: '.NET', icon: '.NET', category: 'FRAMEWORK', color: '#a89aff', detail: 'Desarrollo backend dentro del ecosistema .NET.' },
  { name: 'Web API', icon: '{↔}', category: 'BACKEND', color: '#70d6ee', detail: 'Construcción de APIs y comunicación entre aplicaciones.' },
  { name: 'SQL', icon: '▤', category: 'BASE DE DATOS', color: '#f4be76', detail: 'Consultas y desarrollo de soluciones con bases de datos relacionales.' },
  { name: 'Angular', icon: 'A', category: 'FRONTEND', color: '#ff859c', detail: 'Una herramienta adicional para construir interfaces web por componentes.' },
  { name: 'TypeScript', icon: 'TS', category: 'LENGUAJE', color: '#75baff', detail: 'Desarrollo con TypeScript. Experiencia adicional con AWS y Serverless Framework.' },
  { name: 'AWS', icon: 'aws', category: 'CLOUD', color: '#ffbe69', detail: 'Experiencia en AWS. Agrega aquí los servicios que has utilizado en tus proyectos.' },
  { name: 'Serverless', icon: 'ϟ', category: 'FRAMEWORK', color: '#ff8b83', detail: 'Experiencia con Serverless Framework para proyectos en la nube.' },
];
export const education = [
  { label: 'FORMACIÓN ACADÉMICA', title: 'Mi escuela', subtitle: 'Agrega el nombre de tu institución', detail: 'Completa tu carrera, periodo de estudios y los aspectos de tu formación que quieras destacar.', icon: '⌂' },
  { label: 'FORMACIÓN TECNOLÓGICA', title: 'Tecnología cursada', subtitle: 'Agrega tu carrera técnica o curso', detail: 'Completa la institución, el programa, las fechas y las tecnologías que estudiaste.', icon: '</>' },
];
export const softSkills = ['Trabajo en equipo', 'Comunicación efectiva', 'Resolución de problemas', 'Adaptabilidad', 'Aprendizaje continuo', 'Organización'];
