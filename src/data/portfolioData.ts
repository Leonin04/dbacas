import { Project, SkillCategory } from '../types';
import { Language } from '../context/LanguageContext';

export interface PersonalInfo {
  name: string;
  handle: string;
  role: string;
  headline: string;
  subtext: string;
  location: string;
  availability: string;
  github: string;
  linkedin: string;
  instagram: string;
  instagramHandle: string;
  email: string;
}

export interface CvEducation {
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface CvProject {
  title: string;
  stack: string;
  githubUrl: string;
  highlights: string[];
}

export interface CvSkillGroup {
  label: string;
  items: string;
}

export interface CvLanguageItem {
  name: string;
  level: string;
}

export interface CvData {
  name: string;
  title: string;
  summary: string;
  education: CvEducation[];
  projects: CvProject[];
  skillGroups: CvSkillGroup[];
  languages: CvLanguageItem[];
}

// -------------------------------------------------------------
// PERSONAL INFO
// -------------------------------------------------------------
const PERSONAL_INFO_ES: PersonalInfo = {
  name: "David Bacas Posadas",
  handle: "Leonin04",
  role: "Doble Grado en Ingeniería Informática y ADE | 5º Curso - UGR",
  headline: "Ingeniería del software y arquitectura de sistemas con visión estratégica de negocio y producto.",
  subtext: "Estudiante de 5º curso del Doble Grado en Ingeniería Informática y ADE en la Universidad de Granada (UGR), cursando la mención en Ingeniería del Software. Apasionado por la tecnología desde siempre. Disfruto aprendiendo.",
  location: "Granada, España",
  availability: "5º Curso Activo // Abierto a nuevos proyectos y oportunidades",
  github: "https://github.com/Leonin04",
  linkedin: "https://www.linkedin.com/in/david-bacas-posadas-07a888312/",
  instagram: "https://www.instagram.com/davidbp04",
  instagramHandle: "davidbp04",
  email: "davidbacasposadas@gmail.com",
};

const PERSONAL_INFO_EN: PersonalInfo = {
  name: "David Bacas Posadas",
  handle: "Leonin04",
  role: "Double Degree in Computer Engineering and Business Administration | 5th Year - UGR",
  headline: "Software engineering and systems architecture with strategic business and product vision.",
  subtext: "5th-year student of the Double Degree in Computer Engineering and Business Administration (BBA) at the University of Granada (UGR), majoring in Software Engineering. Lifelong tech enthusiast. Passionate about continuous learning.",
  location: "Granada, Spain",
  availability: "5th Year Active // Open to new projects and opportunities",
  github: "https://github.com/Leonin04",
  linkedin: "https://www.linkedin.com/in/david-bacas-posadas-07a888312/",
  instagram: "https://www.instagram.com/davidbp04",
  instagramHandle: "davidbp04",
  email: "davidbacasposadas@gmail.com",
};

// -------------------------------------------------------------
// PROJECTS
// -------------------------------------------------------------
const PROJECTS_ES: Project[] = [
  {
    id: "goiko-finder",
    title: "Goiko Finder",
    category: "Diseño",
    challenge: "Análisis de fricciones heurísticas y fallos de usabilidad web para redefinir la arquitectura de interacción.",
    functionality: "Revisión de la web de Goiko, búsqueda predictiva y prototipo de alta fidelidad con solución optimizada.",
    technologies: ["UX Research", "Usability Testing", "Figma", "HTML/CSS", "Prototipado"],
    githubUrl: "https://github.com/DIUGrupoColesterMax/UX_CaseStudyColesterMax",
    videoFolder: "GoikoFinder",
    featured: true
  },
  {
    id: "frog-off",
    title: "FrogOff",
    category: "Implementación",
    challenge: "Modelado 3D íntegro y programación de físicas, colisiones y cámara fluida en navegador sobre WebGL.",
    functionality: "Juego 3D en laberinto con recolección de objetos, obstáculos interactivos y renderizado en Three.js.",
    technologies: ["Three.js", "JavaScript", "WebGL", "Modelado 3D", "Python"],
    githubUrl: "https://github.com/Leonin04/FrogOff",
    videoFolder: "FroggOff",
    featured: true
  },
  {
    id: "irr-garten",
    title: "IrrGarten",
    category: "Implementación",
    challenge: "Dominio de POO avanzada, patrones de diseño y polimorfismo manteniendo paridad en Java y Ruby.",
    functionality: "Juego de laberinto y supervivencia con combate por turnos, ejecutable tanto en interfaz GUI como en CLI.",
    technologies: ["Java", "Ruby", "Swing GUI", "CLI", "POO Avanzada", "Patrones de Diseño"],
    githubUrl: "https://github.com/Leonin04/IrrGarten",
    videoFolder: "IrrGarten",
    featured: true
  },
  {
    id: "casino",
    title: "Casino Online",
    category: "Implementación",
    challenge: "Arquitectura desacoplada, gestión segura del flujo de apuestas y sincronización cliente-servidor.",
    functionality: "Casino online interactivo con vistas y paneles independientes para administradores y jugadores.",
    technologies: ["React", "Vite", "Node.js", "API REST", "JavaScript", "Arquitectura Desacoplada"],
    githubUrl: "https://github.com/LasanaTeam/Casino",
    videoFolder: "Casino",
    featured: true
  },
  {
    id: "incidencias-molvizar",
    title: "Incidencias Molvízar",
    category: "Implementación",
    challenge: "Arquitectura backend en PHP y motor de plantillas Twig con persistencia relacional en MySQL.",
    functionality: "Portal ciudadano de reporte y seguimiento de incidencias con panel de gestión para el ayuntamiento.",
    technologies: ["PHP", "Twig", "MySQL", "JavaScript", "HTML5/CSS3", "Gestión Municipal"],
    githubUrl: "https://github.com/Leonin04/IncidenciasMolvizar",
    videoFolder: "IncidenciasMolvizar",
    featured: true
  }
];

const PROJECTS_EN: Project[] = [
  {
    id: "goiko-finder",
    title: "Goiko Finder",
    category: "Design",
    challenge: "Heuristic friction analysis and web usability audits to redefine interaction architecture.",
    functionality: "Goiko website audit, predictive search flow, and high-fidelity prototype with optimized UX.",
    technologies: ["UX Research", "Usability Testing", "Figma", "HTML/CSS", "Prototyping"],
    githubUrl: "https://github.com/DIUGrupoColesterMax/UX_CaseStudyColesterMax",
    videoFolder: "GoikoFinder",
    featured: true
  },
  {
    id: "frog-off",
    title: "FrogOff",
    category: "Implementation",
    challenge: "End-to-end 3D modeling and programming of physics, collisions, and smooth camera in-browser with WebGL.",
    functionality: "3D maze game featuring item collection, interactive obstacles, and Three.js rendering.",
    technologies: ["Three.js", "JavaScript", "WebGL", "3D Modeling", "Python"],
    githubUrl: "https://github.com/Leonin04/FrogOff",
    videoFolder: "FroggOff",
    featured: true
  },
  {
    id: "irr-garten",
    title: "IrrGarten",
    category: "Implementation",
    challenge: "Advanced OOP mastery, design patterns, and polymorphism maintaining parity across Java and Ruby.",
    functionality: "Maze survival game featuring turn-based combat, runnable both in GUI and CLI interfaces.",
    technologies: ["Java", "Ruby", "Swing GUI", "CLI", "Advanced OOP", "Design Patterns"],
    githubUrl: "https://github.com/Leonin04/IrrGarten",
    videoFolder: "IrrGarten",
    featured: true
  },
  {
    id: "casino",
    title: "Casino Online",
    category: "Implementation",
    challenge: "Decoupled architecture, secure betting flow management, and client-server synchronization.",
    functionality: "Interactive online casino with dedicated views and dashboards for admins and players.",
    technologies: ["React", "Vite", "Node.js", "REST API", "JavaScript", "Decoupled Architecture"],
    githubUrl: "https://github.com/LasanaTeam/Casino",
    videoFolder: "Casino",
    featured: true
  },
  {
    id: "incidencias-molvizar",
    title: "Incidencias Molvízar",
    category: "Implementation",
    challenge: "Backend architecture in PHP and Twig templating engine with relational persistence in MySQL.",
    functionality: "Citizen incident reporting and tracking portal with an administrative management dashboard for the town council.",
    technologies: ["PHP", "Twig", "MySQL", "JavaScript", "HTML5/CSS3", "Municipal Management"],
    githubUrl: "https://github.com/Leonin04/IncidenciasMolvizar",
    videoFolder: "IncidenciasMolvizar",
    featured: true
  }
];

// -------------------------------------------------------------
// SKILL CATEGORIES
// -------------------------------------------------------------
const SKILL_CATEGORIES_ES: SkillCategory[] = [
  {
    title: "Lenguajes de Programación",
    description: "Dominio de C++ en bajo nivel junto con lenguajes POO, scripting en Bash y web.",
    skills: [
      { name: "C++", focus: "Punteros, memoria dinámica, sobrecarga de operadores/funciones, STL y algoritmos" },
      { name: "Java", focus: "Programación Orientada a Objetos sólida, herencia, interfaces, colecciones y sockets" },
      { name: "Ruby", focus: "POO dinámica, scripts modulares y sintaxis expresiva" },
      { name: "JavaScript", focus: "Frontend moderno, interacción con DOM, asincronía y Three.js" },
      { name: "Bash / Shell", focus: "Scripts de automatización y manejo fluido de terminal Linux" },
      { name: "PHP", focus: "Fundamentos de desarrollo web backend y manejo de servidores" }
    ]
  },
  {
    title: "Algoritmia & Sistemas Distribuidos",
    description: "Estructuras de datos avanzadas, diseño de algoritmos clásicos y coordinación en red.",
    skills: [
      { name: "Algoritmos de Búsqueda", focus: "Dijkstra, A* (A-Star), heurísticas y optimización en grafos" },
      { name: "Estructuras de Datos", focus: "Árboles binarios/AVL, vectores dinámicos, sets, maps y grafos en C++" },
      { name: "Paradigmas Algorítmicos", focus: "Greedy (voraces), Divide y Vencerás, Backtracking y análisis de coste" },
      { name: "Sistemas Distribuidos", focus: "Algoritmos de exclusión mutua, sincronización y sockets cliente-servidor" }
    ]
  },
  {
    title: "Ingeniería del Software & Web",
    description: "Modelado formal de requisitos, visualización 3D y desarrollo de videojuegos.",
    skills: [
      { name: "Three.js & Gráficos", focus: "Renderizado y manipulación de entornos 3D interactivos en WebGL" },
      { name: "HTML5 & CSS3", focus: "Estructuración semántica, maquetación y diseño web responsive" },
      { name: "Ingeniería del Software", focus: "Documentación previa, diagramas UML, casos de uso y diseño POO" },
      { name: "Godot Engine", focus: "Desarrollo básico de videojuegos, árboles de nodos y escenas interactivas" }
    ]
  },
  {
    title: "Administración de Empresas & ADE",
    description: "Competencias analíticas, financieras, económicas y soft-skills adquiridas en ADE.",
    skills: [
      { name: "Análisis de Estados Financieros", focus: "Lectura e interpretación de balance de situación y cuentas de PyG" },
      { name: "Operaciones Financieras", focus: "Cálculo de rentabilidades, flujos financieros y valoración de proyectos" },
      { name: "Micro & Macroeconomía", focus: "Estructura de mercados, funcionamiento empresarial y variables macro" },
      { name: "Trabajo en Equipo & Soft Skills", focus: "Liderazgo, adaptabilidad internacional (Erasmus Tailandia) y comunicación" }
    ]
  }
];

const SKILL_CATEGORIES_EN: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Low-level C++ proficiency alongside OOP languages, Bash scripting, and web development.",
    skills: [
      { name: "C++", focus: "Pointers, dynamic memory, operator/function overloading, STL, and algorithms" },
      { name: "Java", focus: "Robust Object-Oriented Programming, inheritance, interfaces, collections, and sockets" },
      { name: "Ruby", focus: "Dynamic OOP, modular scripts, and expressive syntax" },
      { name: "JavaScript", focus: "Modern frontend, DOM manipulation, asynchronous programming, and Three.js" },
      { name: "Bash / Shell", focus: "Automation scripting and proficient Linux terminal workflow" },
      { name: "PHP", focus: "Backend web development fundamentals and server handling" }
    ]
  },
  {
    title: "Algorithms & Distributed Systems",
    description: "Advanced data structures, classic algorithm design, and network coordination.",
    skills: [
      { name: "Search Algorithms", focus: "Dijkstra, A* (A-Star), heuristics, and graph optimization" },
      { name: "Data Structures", focus: "Binary/AVL trees, dynamic vectors, sets, maps, and graphs in C++" },
      { name: "Algorithmic Paradigms", focus: "Greedy, Divide & Conquer, Backtracking, and computational complexity analysis" },
      { name: "Distributed Systems", focus: "Mutual exclusion algorithms, synchronization, and client-server sockets" }
    ]
  },
  {
    title: "Software Engineering & Web",
    description: "Formal requirements modeling, 3D visualization, and game development.",
    skills: [
      { name: "Three.js & Graphics", focus: "Rendering and manipulation of interactive 3D environments in WebGL" },
      { name: "HTML5 & CSS3", focus: "Semantic markup, layout architecture, and responsive web design" },
      { name: "Software Engineering", focus: "Technical documentation, UML diagrams, use cases, and OOP design" },
      { name: "Godot Engine", focus: "Game development fundamentals, node trees, and interactive scenes" }
    ]
  },
  {
    title: "Business Administration & Management",
    description: "Analytical, financial, economic skills and soft-skills developed in Business Administration.",
    skills: [
      { name: "Financial Statement Analysis", focus: "Interpretation of balance sheets, P&L statements, and cash flows" },
      { name: "Financial Operations", focus: "Yield calculation, discounted cash flows, and investment project valuation" },
      { name: "Micro & Macroeconomics", focus: "Market structures, corporate economics, and macroeconomic indicators" },
      { name: "Teamwork & Soft Skills", focus: "Leadership, global adaptability (Erasmus Thailand), and communication" }
    ]
  }
];

// -------------------------------------------------------------
// CV DATA
// -------------------------------------------------------------
const CV_DATA_ES: CvData = {
  name: "David Bacas Posadas",
  title: "Doble Grado en Ingeniería Informática y ADE (5º Curso) · Mención en Ingeniería del Software",
  summary: "Estudiante de 5º curso del Doble Grado en Ingeniería Informática y ADE en la Universidad de Granada (UGR), especializado en Ingeniería del Software. Combino rigor técnico en algoritmia, sistemas distribuidos y desarrollo web con análisis financiero, visión de producto y experiencia académica internacional.",
  education: [
    {
      degree: "Doble Grado en Ingeniería Informática y Administración y Dirección de Empresas (ADE)",
      institution: "Universidad de Granada (UGR), España",
      period: "2022 – 2027 · 5º Curso",
      details: "Mención en Ingeniería del Software · Estructuras de datos, sistemas distribuidos, POO, análisis financiero y dirección estratégica."
    },
    {
      degree: "Movilidad Académica Internacional — Tailandia (Intercambio / Erasmus)",
      institution: "Programa de Movilidad Internacional · UGR",
      period: "Ago. 2024 – Dic. 2024",
      details: "Estudios universitarios cursados íntegramente en inglés en entorno multicultural; adaptación, autonomía y trabajo en equipo internacional."
    }
  ],
  projects: [
    {
      title: "Casino Online",
      stack: "React · Vite · Node.js · API REST · JavaScript",
      githubUrl: "https://github.com/LasanaTeam/Casino",
      highlights: [
        "Arquitectura cliente-servidor desacoplada con sincronización en tiempo real y gestión segura del flujo de apuestas.",
        "Paneles independientes para jugadores y administración desarrollados en equipo."
      ]
    },
    {
      title: "Incidencias Molvízar",
      stack: "PHP · Twig · MySQL · JavaScript · HTML5/CSS3",
      githubUrl: "https://github.com/Leonin04/IncidenciasMolvizar",
      highlights: [
        "Portal ciudadano para reporte y seguimiento de incidencias municipales con persistencia relacional en MySQL.",
        "Backend en PHP con plantillas Twig y panel de gestión administrativa para el ayuntamiento."
      ]
    },
    {
      title: "IrrGarten",
      stack: "Java · Ruby · Swing GUI · CLI · Patrones de Diseño",
      githubUrl: "https://github.com/Leonin04/IrrGarten",
      highlights: [
        "Juego de laberinto y combate por turnos implementado en paralelo en Java y Ruby manteniendo paridad funcional.",
        "Aplicación estricta de POO avanzada, polimorfismo y desacoplamiento entre lógica e interfaz (GUI Swing y CLI)."
      ]
    },
    {
      title: "FrogOff",
      stack: "Three.js · WebGL · JavaScript · Modelado 3D · Python",
      githubUrl: "https://github.com/Leonin04/FrogOff",
      highlights: [
        "Videojuego 3D en navegador sobre WebGL con modelado íntegro, físicas, detección de colisiones y cámara fluida."
      ]
    },
    {
      title: "Goiko Finder",
      stack: "UX Research · Usability Testing · Figma · HTML/CSS",
      githubUrl: "https://github.com/DIUGrupoColesterMax/UX_CaseStudyColesterMax",
      highlights: [
        "Auditoría heurística y rediseño de arquitectura de interacción con búsqueda predictiva y prototipo de alta fidelidad."
      ]
    }
  ],
  skillGroups: [
    {
      label: "Lenguajes",
      items: "C++, Java, Ruby, JavaScript, PHP, SQL, Bash / Shell"
    },
    {
      label: "Web, Gráficos & Herramientas",
      items: "React, Vite, Node.js, Twig, MySQL, Three.js / WebGL, HTML5, CSS3, Godot Engine, Figma, Git, Linux"
    },
    {
      label: "Ingeniería & Sistemas",
      items: "Estructuras de Datos (árboles AVL, grafos), Algoritmia (Dijkstra, A*, Greedy, D&C, Backtracking), POO, Patrones de Diseño, UML, Sistemas Distribuidos"
    },
    {
      label: "ADE & Gestión",
      items: "Análisis de Estados Financieros (Balance, PyG), Valoración de Flujos y Proyectos, Micro/Macroeconomía, Trabajo en Equipo"
    }
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B2 (TOEFL) · Competencia profesional y académica (movilidad en Tailandia)" }
  ]
};

const CV_DATA_EN: CvData = {
  name: "David Bacas Posadas",
  title: "Double Degree in Computer Engineering & Business Administration (5th Year) · Software Engineering Major",
  summary: "5th-year Double Degree student in Computer Engineering and Business Administration (BBA) at the University of Granada (UGR), majoring in Software Engineering. I combine technical rigor in algorithms, distributed systems, and web development with financial acumen, product vision, and international academic experience.",
  education: [
    {
      degree: "Double Degree in Computer Engineering and Business Administration (BBA)",
      institution: "University of Granada (UGR), Spain",
      period: "2022 – 2027 · 5th Year",
      details: "Major in Software Engineering · Data structures, distributed systems, OOP, financial analysis, and corporate strategy."
    },
    {
      degree: "International Academic Mobility — Thailand (Exchange / Erasmus)",
      institution: "International Mobility Program · UGR",
      period: "Aug 2024 – Dec 2024",
      details: "University coursework completed in English within a multicultural environment; adaptability, autonomy, and cross-cultural teamwork."
    }
  ],
  projects: [
    {
      title: "Casino Online",
      stack: "React · Vite · Node.js · REST API · JavaScript",
      githubUrl: "https://github.com/LasanaTeam/Casino",
      highlights: [
        "Decoupled client-server architecture with real-time synchronization and secure betting flow management.",
        "Built dedicated views and management dashboards for both players and administrators."
      ]
    },
    {
      title: "Incidencias Molvízar",
      stack: "PHP · Twig · MySQL · JavaScript · HTML5/CSS3",
      githubUrl: "https://github.com/Leonin04/IncidenciasMolvizar",
      highlights: [
        "Citizen municipal incident reporting and tracking portal backed by relational MySQL persistence.",
        "PHP backend with Twig templating and an administrative dashboard for town council operations."
      ]
    },
    {
      title: "IrrGarten",
      stack: "Java · Ruby · Swing GUI · CLI · Design Patterns",
      githubUrl: "https://github.com/Leonin04/IrrGarten",
      highlights: [
        "Turn-based survival maze game implemented across both Java and Ruby with full feature parity.",
        "Applied advanced OOP, polymorphism, and clean separation between game logic and UI (Swing GUI & CLI)."
      ]
    },
    {
      title: "FrogOff",
      stack: "Three.js · WebGL · JavaScript · 3D Modeling · Python",
      githubUrl: "https://github.com/Leonin04/FrogOff",
      highlights: [
        "In-browser 3D WebGL maze game featuring custom 3D models, physics, collision detection, and smooth camera controls."
      ]
    },
    {
      title: "Goiko Finder",
      stack: "UX Research · Usability Testing · Figma · HTML/CSS",
      githubUrl: "https://github.com/DIUGrupoColesterMax/UX_CaseStudyColesterMax",
      highlights: [
        "Heuristic usability audit and interaction architecture redesign with predictive search and high-fidelity prototyping."
      ]
    }
  ],
  skillGroups: [
    {
      label: "Languages",
      items: "C++, Java, Ruby, JavaScript, PHP, SQL, Bash / Shell"
    },
    {
      label: "Web, Graphics & Tools",
      items: "React, Vite, Node.js, Twig, MySQL, Three.js / WebGL, HTML5, CSS3, Godot Engine, Figma, Git, Linux"
    },
    {
      label: "Engineering & Systems",
      items: "Data Structures (AVL trees, graphs), Algorithms (Dijkstra, A*, Greedy, D&C, Backtracking), OOP, Design Patterns, UML, Distributed Systems"
    },
    {
      label: "Business & Management",
      items: "Financial Statement Analysis (Balance Sheet, P&L), Cash Flow & Project Valuation, Micro/Macroeconomics, Teamwork"
    }
  ],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "B2 (TOEFL) · Professional & academic proficiency (international mobility in Thailand)" }
  ]
};

// -------------------------------------------------------------
// GETTERS BY LANGUAGE
// -------------------------------------------------------------
export const getPersonalInfo = (lang: Language): PersonalInfo =>
  lang === 'en' ? PERSONAL_INFO_EN : PERSONAL_INFO_ES;

export const getProjects = (lang: Language): Project[] =>
  lang === 'en' ? PROJECTS_EN : PROJECTS_ES;

export const getSkillCategories = (lang: Language): SkillCategory[] =>
  lang === 'en' ? SKILL_CATEGORIES_EN : SKILL_CATEGORIES_ES;

export const getCvData = (lang: Language): CvData =>
  lang === 'en' ? CV_DATA_EN : CV_DATA_ES;

// Default exports for backward compatibility
export const PERSONAL_INFO = PERSONAL_INFO_ES;
export const PROJECTS = PROJECTS_ES;
export const SKILL_CATEGORIES = SKILL_CATEGORIES_ES;
export const CV_DATA = CV_DATA_ES;
