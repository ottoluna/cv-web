export type ProjectCategory = 'all' | 'telecom' | 'automation' | 'personal';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  description: string;
  highlights: string[];
  stack: string[];
  /** Optional short loop video paths placed inside public/videos/ */
  videoMp4?: string;
  videoWebm?: string;
  /** Optional static preview image placed inside public/media/ */
  posterImage?: string;
  /** Expected video filename hint shown when no video is loaded yet */
  videoPlaceholderHint: string;
  badge?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  bullets: string[];
  tags: string[];
}

export interface SkillGroup {
  title: string;
  iconName: 'radio' | 'database' | 'bot' | 'globe';
  items: string[];
}

export const PROFILE = {
  name: 'Otto Luna',
  headline: 'Ingeniero en Telecomunicaciones | Optimización RAN 4G/5G, Automatización con Python & IA',
  location: 'La Molina, Lima — Perú',
  phone: '+51 919 753 310',
  whatsappUrl: 'https://wa.me/51919753310',
  email: 'ottoluna@gmail.com',
  domain: 'ottoluna.moonplace.cc',
  cvPdfPath: '/ottoluna_cv_2026.pdf',
  summary:
    'Ingeniero Electrónico (PUCP) con más de 25 años de trayectoria en operación y optimización de redes móviles (2G, 3G, 4G LTE y 5G NR) sobre infraestructura Huawei. Especializado en automatización de ingeniería RAN con Python, analítica avanzada de KPIs, GIS (QGIS/Folium) y desarrollo de soluciones de Inteligencia Artificial aplicadas (pipelines RAG sobre ChromaDB, integración MCP y orquestación en n8n).',
  stats: [
    { value: '25+ años', label: 'Experiencia Telecom' },
    { value: '4G / 5G NR', label: 'Huawei RAN & RF' },
    { value: '>106k', label: 'Fragmentos RAG Telecom' },
    { value: 'Python · n8n · IA', label: 'Automatización End-to-End' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rag-mcp-telecom',
    title: 'Asistente RAG + MCP para Huawei eRAN / 5G NR',
    subtitle: 'IA aplicada a documentación técnica y datafill de red',
    category: 'telecom',
    categoryLabel: 'Telecom & IA',
    badge: 'Destacado',
    featured: true,
    description:
      'Asistente técnico especializado en documentación oficial Huawei eRAN 22.1 y 5G NR, conectado en tiempo real a una base de datos SQLite centralizada mediante Model Context Protocol (MCP) para soporte RF y generación asistida de scripts MML.',
    highlights: [
      'Base vectorial ChromaDB con >106,000 fragmentos indexados (all-MiniLM-L6-v2).',
      'Integración con Google Gemini API y servidor MCP sobre SQLite (datafill 4G/5G, celdas, NEs e inventario).',
      'Acelera consultas de parámetros, troubleshooting y generación de comandos MML.',
    ],
    stack: ['Python', 'ChromaDB', 'MCP', 'Gemini API', 'SQLite', 'HuggingFace'],
    videoMp4: '/videos/rag-telecom.mp4',
    videoWebm: '/videos/rag-telecom.webm',
    videoPlaceholderHint: 'public/videos/rag-telecom.mp4',
  },
  {
    id: 'drumscribe-studio',
    title: 'DrumScribe Studio',
    subtitle: 'Partituras interactivas de batería — Proyecto familiar',
    category: 'personal',
    categoryLabel: 'Personal / Makers',
    badge: 'Proyecto Personal',
    featured: true,
    description:
      'Aplicación interactiva diseñada en casa para que mi hijo practique batería leyendo partituras sincronizadas con el audio real de cada canción, separando pistas (stems) y ajustando el tempo sin perder afinación.',
    highlights: [
      'Mezclador de stems independiente: Batería, Acompañamiento y Master con Mute/Solo.',
      'Modos Práctica (sin batería), Estudio (solo batería) y Mezcla Completa.',
      'Control de velocidad (0.5x a 1.25x), ajuste de sync en ms, zoom y auto-scroll vertical/cinta.',
    ],
    stack: ['React', 'TypeScript', 'Web Audio / Stems', 'MusicXML / Canvas', 'Vite'],
    posterImage: '/media/drumscribe-studio.jpg',
    videoMp4: '/videos/drumscribe.mp4',
    videoWebm: '/videos/drumscribe.webm',
    videoPlaceholderHint: 'public/videos/drumscribe.mp4',
  },
  {
    id: 'ran-automation-suite',
    title: 'Suite de Auditoría CME/MAE & Top Cells GIS',
    subtitle: 'Ingeniería RAN automatizada y cartografía RF',
    category: 'telecom',
    categoryLabel: 'Telecom & IA',
    description:
      'Herramientas desktop en Python/Tkinter con pruebas unitarias para auditoría masiva de parámetros CME/MAE (switches compuestos y Modifications bit a bit), análisis Pareto 80/20 de Top Cells, detección de Efecto Máscara y mapas interactivos en QGIS/Folium.',
    highlights: [
      'Generación automatizada de reportes ejecutivos BBH/semanales en PowerPoint y Excel con conclusiones vía Gemini AI.',
      'Monitoreo interactivo de KPIs integrado con Microsoft Graph API.',
      'Automatización cartográfica en PyQGIS / GDAL / GeoPackage y mapas web multi-banda.',
    ],
    stack: ['Python', 'Tkinter', 'PyQGIS', 'Folium', 'OpenPyXL', 'Power BI', 'Gemini AI'],
    videoMp4: '/videos/ran-suite.mp4',
    videoWebm: '/videos/ran-suite.webm',
    videoPlaceholderHint: 'public/videos/ran-suite.mp4',
  },
  {
    id: 'bvl-trading-scanner',
    title: 'Escáner de Trading & Alertas BVL en n8n',
    subtitle: 'Automatización del mercado financiero en tiempo real',
    category: 'automation',
    categoryLabel: 'Automatización & Finanzas',
    description:
      'Escáner automatizado orquestado en n8n con arquitectura de doble base de datos (PostgreSQL + SQLite) para monitoreo de acciones y commodities, cálculo de indicadores técnicos y alertas condicionales instantáneas por Telegram.',
    highlights: [
      'Nodos JavaScript personalizados para cálculo de RSI y MACD.',
      'Integración con API de Twelve Data para seguimiento de commodities en tiempo real.',
      'Notificaciones automáticas vía Telegram Bot según umbrales de señal.',
    ],
    stack: ['n8n', 'JavaScript', 'PostgreSQL', 'SQLite', 'Twelve Data API', 'Telegram Bot'],
    videoMp4: '/videos/bvl-scanner.mp4',
    videoWebm: '/videos/bvl-scanner.webm',
    videoPlaceholderHint: 'public/videos/bvl-scanner.mp4',
  },
  {
    id: 'whatsapp-multimodal-ai',
    title: 'Chatbot Multimodal WhatsApp con Voz e IA',
    subtitle: 'Transcripción Whisper + Gemini + Síntesis de voz',
    category: 'automation',
    categoryLabel: 'Automatización & Finanzas',
    description:
      'Agente conversacional sobre Evolution API capaz de recibir notas de voz en WhatsApp, transcribirlas con ultra-baja latencia, razonar respuestas contextuales y responder con audio sintetizado.',
    highlights: [
      'Transcripción de audio con Whisper-large-v3 (Groq).',
      'Generación de respuestas inteligentes con Google Gemini.',
      'Envío de notas de voz sintetizadas mediante Google Text-to-Speech.',
    ],
    stack: ['Evolution API', 'n8n', 'Groq Whisper', 'Google Gemini', 'Google TTS'],
    videoMp4: '/videos/whatsapp-ai.mp4',
    videoWebm: '/videos/whatsapp-ai.webm',
    videoPlaceholderHint: 'public/videos/whatsapp-ai.mp4',
  },
  {
    id: 'scraping-ops-automation',
    title: 'Pipeline de Scraping & Cotizador con IA',
    subtitle: 'Extracción masiva y operaciones comerciales',
    category: 'automation',
    categoryLabel: 'Automatización & Finanzas',
    description:
      'Flujos de scraping automatizado con bucles de paginación complejos para estructurar datos inmobiliarios en Google Sheets, junto a un sistema de cálculo de tarifas integrado con IA y Gmail.',
    highlights: [
      'Paginación resiliente y limpieza automática de registros hacia Google Sheets.',
      'Cálculo dinámico de tarifas y redacción personalizada de correos vía IA + Gmail.',
    ],
    stack: ['n8n', 'JavaScript', 'Google Sheets API', 'Gmail API', 'LLMs'],
    videoMp4: '/videos/scraping-ops.mp4',
    videoWebm: '/videos/scraping-ops.webm',
    videoPlaceholderHint: 'public/videos/scraping-ops.mp4',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Experis (Cliente: Entel Perú)',
    role: 'Optimización RAN 4G/5G & Automatización',
    period: 'julio 2026 — Presente',
    bullets: [
      'Despliegue, optimización y monitoreo de features Huawei 4G LTE (eRAN 21.1/22.1) y 5G NR (RAN 9.1/10.1): SCG Addition Based on Virtual Grids, IBWO, NSA Anchor B2/PCCFREQ, MFBI B66, 5G CA Inter-Site, iBeam 3.0, Uplink Boosting 2.0, UL Preallocation y Dynamic Split.',
      'Aplicaciones desktop en Python/Tkinter (con pruebas unitarias) para auditoría y modificación masiva CME/MAE y reportes ejecutivos BBH/semanales en PowerPoint y Excel con conclusiones generadas vía Gemini AI.',
      'Analizadores de Top Cells y Throughput (Pareto 80/20, agregación ponderada, Efecto Máscara, dashboards HTML), monitoreo con Microsoft Graph API y automatización cartográfica en QGIS / PyQGIS / Folium.',
      'Asistente RAG especializado en Huawei eRAN 22.1 / 5G NR (ChromaDB >106k fragmentos + Gemini API) conectado vía MCP a SQLite centralizada para soporte RF y scripts MML.',
    ],
    tags: ['5G NR', '4G LTE', 'Python', 'RAG / MCP', 'PyQGIS', 'Gemini API'],
  },
  {
    company: 'INCOBECH Telecomunicaciones',
    role: 'Optimización RF',
    period: 'abril 2026 — junio 2026',
    bullets: [
      'Gestión y resolución de incidencias de red móvil vía tickets enfocadas en cobertura y calidad de servicio.',
      'Análisis de KPIs de red (RSRP, RSRQ, SINR, throughput) para diagnóstico de causas raíz (interferencia, congestión, baja cobertura).',
      'Ejecución y validación de ajustes de parámetros RF en coordinación con operación y campo.',
    ],
    tags: ['Optimización RF', 'KPIs', 'RSRP/SINR', 'Troubleshooting'],
  },
  {
    company: 'Proyectos Independientes & Portafolio Técnico',
    role: 'Arquitectura de Automatización e IA',
    period: 'enero — marzo 2026',
    bullets: [
      'Escáner de trading automatizado (BVL & commodities) en n8n con PostgreSQL + SQLite, RSI/MACD en JS, Twelve Data API y alertas en Telegram.',
      'Chatbot multimodal para WhatsApp (Evolution API) con Whisper-large-v3 (Groq), Google Gemini y Google TTS.',
      'Pipelines de scraping inmobiliario hacia Google Sheets y cotizadores automatizados con IA y Gmail.',
    ],
    tags: ['n8n', 'PostgreSQL', 'Evolution API', 'Telegram Bot', 'Gemini'],
  },
  {
    company: 'Huawei del Perú',
    role: 'Wireless Engineer',
    period: '2008 — 2025',
    bullets: [
      'Soporte y optimización de redes móviles 2G/3G/4G/5G para operadores nacionales.',
      'Automatización de reportes técnicos y análisis con Python, reduciendo tareas manuales repetitivas.',
      'Dashboards en Power BI para monitoreo de congestión, accesibilidad y rendimiento de red.',
      'Participación en proyectos de rehoming, integración de nuevos nodos y validación/aceptación internacional.',
    ],
    tags: ['Huawei RAN', '2G/3G/4G/5G', 'Python', 'Power BI', 'Rehoming'],
  },
  {
    company: 'GMC Engineering Solutions',
    role: 'Consultor',
    period: '2003 — 2008',
    bullets: [
      'Implementación de BSCs CDMA en proyectos internacionales (Brasil, México y Honduras).',
      'Elaboración de propuestas técnicas para proyectos de telecomunicaciones.',
    ],
    tags: ['CDMA', 'BSC', 'Proyectos Internacionales'],
  },
  {
    company: 'Motorola del Perú',
    role: 'Operaciones',
    period: '1997 — 2001',
    bullets: [
      'Planificación, instalación y expansión de centrales celulares.',
      'Automatización de tareas operativas, monitoreo y actualizaciones de software en redes 2G a nivel nacional.',
    ],
    tags: ['Redes 2G', 'Centrales Celulares', 'Operaciones'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Tecnologías RAN & RF',
    iconName: 'radio',
    items: [
      '5G NR (NSA/EN-DC, CA Inter-Site, Massive MIMO/IBWO)',
      '4G LTE / VoLTE (eRAN 21.1/22.1, MFBI, Dynamic Split)',
      'UMTS & GSM',
      'Optimización RF & KPIs',
      'Gestión MML Huawei (CME / MAE)',
    ],
  },
  {
    title: 'Datos, GIS & Software',
    iconName: 'database',
    items: [
      'Python (Pandas, NumPy, Matplotlib, OpenPyXL, PyMuPDF, Tkinter)',
      'SQLite / SQL Server / PostgreSQL',
      'Power BI (DAX)',
      'QGIS (PyQGIS, GDAL/OGR, GeoPackage, Folium)',
      'Excel Avanzado',
    ],
  },
  {
    title: 'Automatización, IA & APIs',
    iconName: 'bot',
    items: [
      'RAG (ChromaDB, LangChain, HuggingFace Embeddings)',
      'LLMs (Google Gemini API, Groq Whisper)',
      'Model Context Protocol (MCP)',
      'n8n & JavaScript',
      'APIs REST, Microsoft Graph, Evolution API, Telegram Bot API',
    ],
  },
  {
    title: 'Formación & Idiomas',
    iconName: 'globe',
    items: [
      'Ingeniero Electrónico — PUCP',
      'Python para Ciencia de Datos — Sistemas UNI (2020)',
      'Fundamentos de SQL Server — DMC Perú (2022)',
      'Español (Nativo) · Inglés (Técnico Intermedio)',
    ],
  },
];
