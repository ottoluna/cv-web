export type ProfileMode = 'ia' | 'telecom';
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
  videoMp4?: string;
  posterImage?: string;
  videoPlaceholderHint: string;
  badge?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  bullets: string[];
  tags: string[];
}

export interface SkillGroup {
  title: string;
  iconName: 'radio' | 'database' | 'bot' | 'globe';
  items: string[];
}

export interface ProfileData {
  mode: ProfileMode;
  shortLabel: string;
  badgeText: string;
  name: string;
  headline: string;
  location: string;
  phone: string;
  whatsappUrl: string;
  email: string;
  domain: string;
  cvPdfPath: string;
  cvPdfFilename: string;
  summary: string;
  stats: { value: string; label: string }[];
  projectsSubtitle: string;
  contactSubtitle: string;
  defaultSubject: string;
  experiences: ExperienceItem[];
  skillGroups: SkillGroup[];
  projectOrder: string[];
}

export const SHARED_CONTACT = {
  name: 'Otto Luna',
  phone: '+51 919 753 310',
  whatsappUrl: 'https://wa.me/51919753310',
  email: 'ottoluna@gmail.com',
  domain: 'ottoluna.moonplace.cc',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rag-mcp-telecom',
    title: 'Asistente RAG + MCP en Producción',
    subtitle: 'IA aplicada a documentación técnica (>106k fragmentos) y SQLite',
    category: 'telecom',
    categoryLabel: 'IA & RAG / MCP',
    badge: 'Destacado',
    featured: true,
    description:
      'Asistente RAG especializado sobre documentación técnica oficial (>106,000 fragmentos en ChromaDB con all-MiniLM-L6-v2 y Google Gemini API), conectado vía Model Context Protocol (MCP) a una base SQLite centralizada para consultas estructuradas y generación automática de scripts.',
    highlights: [
      'Base vectorial ChromaDB con >106,000 fragmentos indexados (all-MiniLM-L6-v2).',
      'Servidor MCP conectado a SQLite centralizada (datafill 4G/5G, celdas, NEs e inventario).',
      'Generación automática de scripts MML y soporte técnico en tiempo real vía Gemini API.',
    ],
    stack: ['Python', 'ChromaDB', 'MCP', 'Gemini API', 'SQLite', 'HuggingFace'],
    videoMp4: '/videos/rag-telecom.mp4',
    videoPlaceholderHint: 'public/videos/rag-telecom.mp4',
  },
  {
    id: 'bvl-trading-scanner',
    title: 'Arquitectura de Automatización Financiera (BVL)',
    subtitle: 'Escáner de trading con PostgreSQL + SQLite en n8n',
    category: 'automation',
    categoryLabel: 'Automatización & n8n',
    badge: 'n8n + Telegram',
    description:
      'Escáner automatizado con doble base de datos (PostgreSQL + SQLite) orquestado en n8n, con nodos JavaScript para cálculo de indicadores técnicos (RSI, MACD), consumo en tiempo real de API externa (Twelve Data) y alertas condicionales en Telegram.',
    highlights: [
      'Nodos JavaScript personalizados para cálculo de RSI y MACD.',
      'Integración con API de Twelve Data para seguimiento de commodities en tiempo real.',
      'Alertas condicionales instantáneas vía Telegram Bot API.',
    ],
    stack: ['n8n', 'JavaScript', 'PostgreSQL', 'SQLite', 'Twelve Data API', 'Telegram Bot'],
    videoMp4: '/videos/bvl-scanner.mp4',
    videoPlaceholderHint: 'public/videos/bvl-scanner.mp4',
  },
  {
    id: 'whatsapp-multimodal-ai',
    title: 'Chatbot Multimodal con IA para WhatsApp',
    subtitle: 'Transcripción Groq Whisper + Gemini + Síntesis de voz',
    category: 'automation',
    categoryLabel: 'Automatización & IA',
    description:
      'Agente interactivo sobre Evolution API capaz de transcribir mensajes de audio con Whisper-large-v3 (Groq), generar respuestas contextuales con Google Gemini y responder con notas de voz sintetizadas mediante Google Text-to-Speech.',
    highlights: [
      'Transcripción de notas de voz de ultra-baja latencia con Whisper-large-v3 (Groq).',
      'Razonamiento y respuestas contextuales con Google Gemini API.',
      'Envío de respuestas en audio sintetizado con Google Text-to-Speech.',
    ],
    stack: ['Evolution API', 'n8n', 'Groq Whisper', 'Google Gemini', 'Google TTS'],
    videoMp4: '/videos/whatsapp-ai.mp4',
    videoPlaceholderHint: 'public/videos/whatsapp-ai.mp4',
  },
  {
    id: 'scraping-ops-automation',
    title: 'Extracción de Datos & Operaciones con IA',
    subtitle: 'Web Scraping complejo, Google Sheets y Gmail automatizado',
    category: 'automation',
    categoryLabel: 'Automatización & Datos',
    description:
      'Ingeniería de flujos de web scraping con bucles de paginación complejos para extraer y estructurar datos en Google Sheets, y sistemas automatizados de cálculo de tarifas integrados con IA y Gmail para comunicaciones personalizadas.',
    highlights: [
      'Paginación resiliente y estructuración automática hacia Google Sheets API.',
      'Cálculo dinámico de tarifas e integración con LLMs y Gmail API.',
    ],
    stack: ['n8n', 'JavaScript', 'Web Scraping', 'Google Sheets API', 'Gmail API'],
    videoMp4: '/videos/scraping-ops.mp4',
    videoPlaceholderHint: 'public/videos/scraping-ops.mp4',
  },
  {
    id: 'ran-automation-suite',
    title: 'Suite Python, Analítica & Dashboards Ejecutivos',
    subtitle: 'Automatización desktop, Power BI / HTML y cartografía GIS',
    category: 'telecom',
    categoryLabel: 'Python & Analytics',
    description:
      'Herramientas desktop en Python/Tkinter (con pruebas unitarias) para auditorías masivas de parámetros, generación automatizada de reportes ejecutivos semanales en PowerPoint y Excel con conclusiones redactadas vía Gemini AI, analizadores Pareto 80/20, Microsoft Graph API y mapas en PyQGIS/Folium.',
    highlights: [
      'Reportes ejecutivos semanales en PowerPoint y Excel con conclusiones vía Gemini AI.',
      'Analizadores de rendimiento (Pareto 80/20, agregación ponderada, dashboards HTML).',
      'Monitoreo interactivo de KPIs con Microsoft Graph API y cartografía en PyQGIS / Folium.',
    ],
    stack: ['Python', 'Tkinter', 'PyQGIS', 'Folium', 'OpenPyXL', 'Microsoft Graph', 'Gemini AI'],
    videoMp4: '/videos/ran-suite.mp4',
    videoPlaceholderHint: 'public/videos/ran-suite.mp4',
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
    videoPlaceholderHint: 'public/videos/drumscribe.mp4',
  },
];

export const PROFILES: Record<ProfileMode, ProfileData> = {
  ia: {
    mode: 'ia',
    shortLabel: 'IA & Automatización',
    badgeText: 'Remoto / Híbrido / Presencial · Python · n8n · Sistemas RAG & MCP',
    ...SHARED_CONTACT,
    headline: 'Especialista en Automatización con IA, Python & Data Analytics | Sistemas RAG, n8n, APIs & BI',
    location: 'Lima, Perú (Remoto / Híbrido / Presencial)',
    cvPdfPath: '/ottoluna_cv_ia_2026.pdf',
    cvPdfFilename: 'ottoluna_cv_ia_2026.pdf',
    summary:
      'Ingeniero Electrónico (PUCP) especializado en automatización de procesos, ingeniería de datos en Python/SQL y desarrollo de soluciones prácticas con Inteligencia Artificial Generativa. Experiencia comprobada diseñando e implementando flujos automatizados en n8n, asistentes RAG en producción (ChromaDB, LangChain, Gemini API), servidores Model Context Protocol (MCP) conectados a bases SQL, bots multimodales para WhatsApp y Telegram, web scraping y sistemas de analítica y reportería ejecutiva (Python, SQL, Power BI). Enfocado en entregar soluciones robustas, medibles y de alto impacto operativo en entornos remotos, híbridos o presenciales.',
    stats: [
      { value: 'Flexible', label: 'Remoto / Híbrido / Presencial' },
      { value: '>106k', label: 'Fragmentos RAG en Prod' },
      { value: 'n8n · MCP · IA', label: 'Automatización & Agentes' },
      { value: 'Python · SQL · BI', label: 'Datos & Reportería' },
    ],
    projectsSubtitle:
      'Flujos en n8n, asistentes RAG + MCP, bots multimodales con IA, pipelines en Python y proyectos personales como DrumScribe Studio.',
    contactSubtitle:
      'Si buscas un especialista para automatizar procesos con IA, Python, flujos en n8n, sistemas RAG/MCP o analítica de datos (remoto, híbrido o presencial), escríbeme aquí. Tu mensaje dispara una alerta directa a mi Telegram vía webhook.',
    defaultSubject: 'Proyecto / Puesto IA & Automatización',
    projectOrder: [
      'rag-mcp-telecom',
      'bvl-trading-scanner',
      'whatsapp-multimodal-ai',
      'scraping-ops-automation',
      'ran-automation-suite',
      'drumscribe-studio',
    ],
    experiences: [
      {
        company: 'Experis (Cliente: Entel Perú)',
        role: 'Automatización de Datos, IA & Optimización RAN 4G/5G',
        period: 'Julio 2026 — Presente',
        bullets: [
          'Asistente RAG + MCP en producción: Implementación de un asistente RAG especializado sobre documentación técnica oficial (>106,000 fragmentos en ChromaDB con all-MiniLM-L6-v2 y Google Gemini API), conectado vía MCP a una base SQLite centralizada para consultas estructuradas y generación automática de scripts.',
          'Aplicaciones y automatización en Python: Desarrollo de herramientas desktop en Python/Tkinter (con pruebas unitarias) para auditorías masivas de parámetros y generación automatizada de reportes ejecutivos semanales en PowerPoint y Excel con conclusiones redactadas vía Gemini AI.',
          'Analítica avanzada y dashboards: Construcción de analizadores de rendimiento y Top Cells (Pareto 80/20, agregación ponderada, dashboards HTML), monitoreo interactivo de KPIs con Microsoft Graph API y automatización cartográfica en QGIS / PyQGIS / Folium.',
          'Despliegue y optimización de redes 4G/5G: Monitoreo y optimización de features avanzados Huawei 4G LTE y 5G NR.',
        ],
        tags: ['RAG / ChromaDB', 'MCP', 'Python', 'Gemini API', 'SQLite', 'PyQGIS'],
      },
      {
        company: 'INCOBECH Telecomunicaciones',
        role: 'Análisis de KPIs y Optimización RF',
        period: 'Abril 2026 — Junio 2026',
        bullets: [
          'Diagnóstico de causa raíz sobre KPIs de red móvil (cobertura, interferencia, congestión y throughput) y resolución de incidencias vía tickets.',
        ],
        tags: ['KPIs', 'Diagnóstico', 'Análisis de Datos'],
      },
      {
        company: 'Proyectos Independientes de Automatización, IA & n8n',
        role: 'Arquitectura de Automatización & IA',
        period: 'Enero 2026 — Marzo 2026',
        bullets: [
          'Arquitectura de Automatización Financiera (BVL): Diseño de un escáner automatizado con doble base de datos (PostgreSQL + SQLite) orquestado en n8n, con nodos JavaScript para cálculo de indicadores técnicos (RSI, MACD), consumo en tiempo real de API externa (Twelve Data) y alertas condicionales en Telegram.',
          'Chatbot Multimodal con IA para WhatsApp: Desarrollo de un agente interactivo sobre Evolution API capaz de transcribir mensajes de audio con Whisper-large-v3 (Groq), generar respuestas contextuales con Google Gemini y responder con notas de voz sintetizadas (Google Text-to-Speech).',
          'Automatización de Extracción de Datos y Operaciones: Ingeniería de flujos de web scraping con bucles de paginación complejos para extraer y estructurar datos en Google Sheets, y sistemas automatizados de cálculo de tarifas integrados con IA y Gmail para comunicaciones personalizadas.',
        ],
        tags: ['n8n', 'PostgreSQL', 'Groq Whisper', 'Gemini API', 'Evolution API', 'Telegram'],
      },
      {
        company: 'Huawei del Perú',
        role: 'Wireless & Automation Engineer',
        period: 'Trayectoria senior de largo plazo (hasta 2025)',
        bullets: [
          'Automatización de reportes técnicos y análisis estadístico con Python, eliminando tareas manuales repetitivas.',
          'Desarrollo de dashboards ejecutivos en Power BI para monitoreo de congestión, accesibilidad y rendimiento de red.',
          'Soporte, optimización y validación de redes móviles 2G/3G/4G/5G para operadores nacionales e internacionales.',
          'Trayectoria previa en proyectos internacionales de telecomunicaciones y operaciones con GMC Engineering Solutions y Motorola del Perú.',
        ],
        tags: ['Python', 'Power BI', 'Automatización', 'Telecom 2G-5G'],
      },
    ],
    skillGroups: [
      {
        title: 'IA Generativa, RAG & Agentes',
        iconName: 'bot',
        items: [
          'Sistemas RAG (ChromaDB, LangChain, HuggingFace Embeddings)',
          'LLMs (Google Gemini API, Groq Whisper-large-v3, Google Text-to-Speech)',
          'Model Context Protocol (MCP)',
          'Prompt Engineering',
        ],
      },
      {
        title: 'Automatización & Integración',
        iconName: 'globe',
        items: [
          'n8n & Webhooks',
          'Python (scripting operativo, Tkinter, pruebas unitarias)',
          'JavaScript & APIs REST',
          'Web Scraping (paginación compleja)',
          'Microsoft Graph API, Evolution API (WhatsApp), Telegram Bot API, Google Sheets / Gmail API',
        ],
      },
      {
        title: 'Datos, SQL & Business Intelligence',
        iconName: 'database',
        items: [
          'Python (Pandas, NumPy, Matplotlib, OpenPyXL, PyMuPDF)',
          'PostgreSQL / SQLite / SQL Server',
          'Power BI (DAX)',
          'QGIS (PyQGIS, GDAL/OGR, GeoPackage, Folium)',
          'Excel Avanzado',
        ],
      },
      {
        title: 'Formación & Idiomas',
        iconName: 'radio',
        items: [
          'Pontificia Universidad Católica del Perú (PUCP) — Ingeniero Electrónico',
          'Python para Ciencia de Datos — Sistemas UNI (2020)',
          'Fundamentos de SQL Server — DMC Perú (2022)',
          'Español (nativo) | Inglés (técnico intermedio)',
        ],
      },
    ],
  },

  telecom: {
    mode: 'telecom',
    shortLabel: 'Telecom RAN 4G/5G',
    badgeText: 'Telecomunicaciones 4G/5G · Python · IA & Automatización',
    ...SHARED_CONTACT,
    headline: 'Ingeniero en Telecomunicaciones | Optimización RAN 4G/5G, Automatización con Python & IA',
    location: 'La Molina, Lima — Perú',
    cvPdfPath: '/ottoluna_cv_2026.pdf',
    cvPdfFilename: 'ottoluna_cv_2026.pdf',
    summary:
      'Ingeniero Electrónico (PUCP) con sólida trayectoria en operación y optimización de redes móviles (2G, 3G, 4G LTE y 5G NR) sobre infraestructura Huawei. Especializado en la automatización de ingeniería RAN, analítica avanzada de KPIs y desarrollo de soluciones de Inteligencia Artificial aplicadas a telecomunicaciones (pipelines RAG sobre ChromaDB, integración MCP y LLMs).',
    stats: [
      { value: '25+ años', label: 'Experiencia Telecom' },
      { value: '4G / 5G NR', label: 'Huawei RAN & RF' },
      { value: '>106k', label: 'Fragmentos RAG Telecom' },
      { value: 'Python · n8n · IA', label: 'Automatización End-to-End' },
    ],
    projectsSubtitle:
      'Soluciones de ingeniería RAN, pipelines RAG/MCP, bots en n8n y proyectos creativos como DrumScribe Studio.',
    contactSubtitle:
      'Si buscas experiencia en optimización RAN 4G/5G, automatización con Python, arquitecturas RAG/MCP o flujos en n8n, escríbeme aquí. Tu mensaje dispara una alerta directa a mi Telegram vía webhook.',
    defaultSubject: 'Consultoría / Oportunidad RAN 4G/5G',
    projectOrder: [
      'rag-mcp-telecom',
      'drumscribe-studio',
      'ran-automation-suite',
      'bvl-trading-scanner',
      'whatsapp-multimodal-ai',
      'scraping-ops-automation',
    ],
    experiences: [
      {
        company: 'Experis (Cliente: Entel Perú)',
        role: 'Optimización RAN 4G/5G & Automatización',
        period: 'julio 2026 — Presente',
        bullets: [
          'Despliegue, optimización y monitoreo de features Huawei 4G LTE (eRAN 21.1/22.1) y 5G NR (RAN 9.1/10.1): SCG Addition Based on Virtual Grids, IBWO, NSA Anchor B2/PCCFREQ, MFBI B66, 5G CA Inter-Site, iBeam 3.0, Uplink Boosting 2.0, UL Preallocation y Dynamic Split Optimization.',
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
    ],
    skillGroups: [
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
    ],
  },
};
