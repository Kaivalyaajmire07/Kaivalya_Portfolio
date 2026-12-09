export interface ProjectMedia {
  url?: string;
  caption: string;
  isRealScreenshot: boolean;
  placeholderTheme?: 'job-search' | 'restaurant-bi' | 'startup-pulse' | 'log-agent';
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  domainDoorId: string;
  timeline: string;
  description: string;
  problemStatement: string;
  features: string[];
  technologies: string[];
  contribution: string;
  reportedMetrics: string[];
  githubUrl?: string;
  liveUrl?: string;
  referenceUrl?: string;
  mainImage: ProjectMedia;
  gallery: ProjectMedia[];
}

export interface PortalDoor {
  id: string;
  doorNumber: string;
  label: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  projectIds: string[];
}

export const PORTAL_DOORS: PortalDoor[] = [
  {
    id: 'ml-analytics',
    doorNumber: '01',
    label: 'Predictive ML',
    subtitle: 'Placement Intelligence',
    summary: 'Supervised Random Forest readiness prediction, K-Means clustering, and SHAP explainability.',
    highlights: [
      '78% accuracy on 300-student dataset',
      'FastAPI + PostgreSQL + React.js',
      'Student & faculty NLQ dashboards',
    ],
    projectIds: ['placement-analytics'],
  },
  {
    id: 'genai-rag',
    doorNumber: '02',
    label: 'GenAI & Agents',
    subtitle: 'RAG & Log Investigation',
    summary: 'Semantic retrieval with LangChain and evidence-grounded cloud log investigation.',
    highlights: [
      'Duplicate task detection via RAG',
      'Gemini + rule-based log fallback',
      'CONFIRMED / INFERRED / UNKNOWN audit',
    ],
    projectIds: ['redundant-effort-radar', 'log-analysis-agent'],
  },
  {
    id: 'bi-dashboards',
    doorNumber: '03',
    label: 'BI & Financial',
    subtitle: 'Power BI & Tableau',
    summary: 'Executive dashboards transforming operational and startup financial metrics into clarity.',
    highlights: [
      'Startup burn rate, runway & health score',
      'Restaurant city, cuisine & delivery KPIs',
      'Interactive cross-filtering & trends',
    ],
    projectIds: ['restaurant-insights', 'startup-pulse'],
  },
  {
    id: 'nlp-apps',
    doorNumber: '04',
    label: 'NLP & APIs',
    subtitle: 'Job Intelligence',
    summary: 'Real-time JSearch REST integration with NLP skill extraction and multi-filter matching.',
    highlights: [
      '43 listings across 39 companies in ~15s',
      '72% average skill-match score',
      '9 interactive search filters in Streamlit',
    ],
    projectIds: ['ai-job-search'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'placement-analytics',
    number: '01',
    title: 'AI-Powered Student Placement Performance Analytics & Dashboard',
    shortTitle: 'PlacementIQ / EduFlow',
    category: 'Artificial Intelligence | Machine Learning | Educational Data Analytics',
    domainDoorId: 'ml-analytics',
    timeline: '08/2026 – Present',
    description:
      'An AI-powered student placement analytics platform designed to analyze academic and behavioral performance and predict placement readiness using machine learning.',
    problemStatement:
      'Institutions often evaluate placement readiness manually across fragmented academic scores, AMCAT assessments, and project records, making early skill-gap intervention slow and opaque.',
    features: [
      'Student performance analytics across academic, AMCAT, and project dimensions',
      'Placement readiness prediction powered by Random Forest',
      'SHAP explainability surfacing feature-level drivers for each prediction',
      'K-Means clustering to segment student readiness cohorts',
      'Skill-gap analysis and personalized improvement tracking',
      'Dedicated Student, Faculty, and Admin dashboards',
      'Natural Language Query (NLQ) interface over structured placement data',
    ],
    technologies: [
      'Python',
      'React.js',
      'FastAPI',
      'PostgreSQL',
      'SQL',
      'Random Forest',
      'K-Means',
      'SHAP',
      'REST APIs',
    ],
    contribution:
      'Team Lead of a 5-member team; owned FastAPI backend development, PostgreSQL database integration, ML model training and evaluation, and project coordination.',
    reportedMetrics: [
      '78% placement readiness prediction accuracy on a 300-student dataset',
      'Built with AMCAT results, project descriptions, and skill-matching scores',
    ],
    mainImage: {
      url: '/assets/projects/project-1-placement-iq.jpg',
      caption: 'EduFlow / PlacementIQ role-based portal (Student, Faculty, Admin) with authenticated login.',
      isRealScreenshot: true,
    },
    gallery: [
      {
        url: '/assets/projects/project-1-placement-iq.jpg',
        caption: 'EduFlow / PlacementIQ role-based login & student intelligence entry screen.',
        isRealScreenshot: true,
      },
    ],
  },
  {
    id: 'redundant-effort-radar',
    number: '02',
    title: 'Redundant Effort Radar',
    shortTitle: 'Redundant Effort Radar',
    category: 'Generative AI | RAG | NLP',
    domainDoorId: 'genai-rag',
    timeline: '08/2026 – 09/2026',
    description:
      'An AI-powered application that identifies potentially duplicate or overlapping work across teams through semantic retrieval and LLM-based reasoning.',
    problemStatement:
      'Cross-functional engineering and analytics teams frequently duplicate tasks because keyword search misses differently worded but semantically identical proposals.',
    features: [
      'Semantic search replacing brittle keyword matching',
      'Duplicate and overlapping task detection across team proposals',
      'RAG-based retrieval pipeline built with LangChain',
      'LLM reasoning and actionable consolidation recommendations',
      'Task similarity analysis before teams invest implementation effort',
    ],
    technologies: ['Python', 'LangChain', 'RAG', 'LLMs', 'NLP'],
    contribution:
      'Designed and built the agentic RAG pipeline, semantic retrieval workflow, LLM reasoning prompts, and deployed web API/interface.',
    reportedMetrics: [
      '70% duplicate detection accuracy evaluated on 10–20 test samples',
    ],
    githubUrl: 'https://github.com/Kaivalyaajmire07/Redundant-Effort-Radar-RAG',
    liveUrl: 'https://redundant-effort-radar-rag-1.onrender.com/',
    mainImage: {
      url: '/assets/projects/project-2-redundant-effort-radar.jpg',
      caption: 'Redundant Effort Radar live web interface — semantic overlap detection powered by RAG.',
      isRealScreenshot: true,
    },
    gallery: [
      {
        url: '/assets/projects/project-2-redundant-effort-radar.jpg',
        caption: 'Redundant Effort Radar hero and interactive analysis entry screen.',
        isRealScreenshot: true,
      },
    ],
  },
  {
    id: 'ai-job-search',
    number: '03',
    title: 'AI Job Search Dashboard',
    shortTitle: 'AI Job Search Dashboard',
    category: 'AI | Data Science | NLP | Dashboard Development',
    domainDoorId: 'nlp-apps',
    timeline: '07/2026 – 08/2026',
    description:
      'An interactive Streamlit job search dashboard that retrieves live job listings via REST APIs and ranks opportunities based on NLP-extracted user skills and preferences.',
    problemStatement:
      'Job seekers waste hours manually scanning multi-page listings without knowing how closely their actual technical stack matches role requirements.',
    features: [
      'Live job listing retrieval via JSearch API (RapidAPI)',
      'NLP-based skill extraction from job descriptions',
      'Automated skill-match scoring and intelligent job recommendations',
      'Nine search filters including role, location, experience, and posted date',
      'Structured JSON parsing and responsive Streamlit dashboard view',
    ],
    technologies: ['Python', 'Streamlit', 'JSearch API', 'RapidAPI', 'REST APIs', 'JSON', 'NLP'],
    contribution:
      'End-to-end architecture, RapidAPI JSearch integration, NLP skill-matching engine, 9-filter UI controls, and Streamlit Cloud deployment.',
    reportedMetrics: [
      '43 listings retrieved from 39 companies in ~15 seconds',
      '72% average skill-match score across evaluated searches',
      '9 interactive search filters supported',
    ],
    githubUrl: 'https://github.com/Kaivalyaajmire07/AI-Job-Search-Dashboard',
    liveUrl: 'https://ai-job-search-dashboard-by-kaivalya-ajmire.streamlit.app/',
    mainImage: {
      url: '/assets/projects/project-3-ai-job-search.png',
      caption: 'AI Job Search Dashboard — Streamlit interface with 9 interactive search filters and real-time JSearch API integration.',
      isRealScreenshot: true,
    },
    gallery: [
      {
        url: '/assets/projects/project-3-ai-job-search.png',
        caption: 'Streamlit job search dashboard showing role, employment, country, location, experience, salary, and remote filters.',
        isRealScreenshot: true,
      },
    ],
  },
  {
    id: 'restaurant-insights',
    number: '04',
    title: 'Restaurant Performance & Customer Insights',
    shortTitle: 'Restaurant Insights BI',
    category: 'Data Analytics | Business Intelligence',
    domainDoorId: 'bi-dashboards',
    timeline: '01/2026 – 02/2026',
    description:
      'A data analysis and business intelligence project identifying restaurant performance trends, pricing dynamics, and customer behavior patterns across cities and cuisines.',
    problemStatement:
      'Raw hospitality and food-delivery datasets contain noisy categorical fields and hidden regional variations that obscure what drives higher customer ratings and order engagement.',
    features: [
      'Python-based data exploration, cleaning, and preprocessing',
      'Customer behavior and sales trend analysis',
      'City-wise restaurant distribution mapping',
      'Online delivery vs. dine-in rating comparison',
      'Cuisine-wise ratings and restaurant category breakdown in Power BI',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'EDA', 'Matplotlib', 'Data Visualization', 'Power BI'],
    contribution:
      'Performed full EDA and data cleaning in Python (Pandas/NumPy) and designed the interactive Power BI KPI dashboard.',
    reportedMetrics: [
      'Multi-dimensional breakdown across city, cuisine, delivery availability, and rating tiers',
    ],
    githubUrl: 'https://github.com/Kaivalyaajmire07/Restaurant-Performance-Customer-Insights',
    referenceUrl: 'https://lnkd.in/de9wpnah',
    mainImage: {
      url: '/assets/projects/project-4-restaurant-insights.jpg',
      caption: 'Restaurant Performance & Customer Insights Power BI Dashboard — city, cuisine, votes, online delivery, and rating band analysis.',
      isRealScreenshot: true,
    },
    gallery: [
      {
        url: '/assets/projects/project-4-restaurant-insights.jpg',
        caption: 'Power BI dashboard visualizing 9,557 cities, 1,831 cuisines, votes, and delivery breakdowns.',
        isRealScreenshot: true,
      },
    ],
  },
  {
    id: 'startup-pulse',
    number: '05',
    title: 'Startup Pulse: Burn Rate, Runway & Growth Dashboard',
    shortTitle: 'Startup Pulse Tableau',
    category: 'Business Analytics | Financial Analytics | Tableau',
    domainDoorId: 'bi-dashboards',
    timeline: '05/2026 – 06/2026',
    description:
      'An interactive Tableau dashboard built to monitor startup financial health, burn rate efficiency, cash runway, and departmental spending for executive decision-making.',
    problemStatement:
      'Early-stage startups need unified visibility into revenue vs. burn trajectory, department cost concentration, and runway risk before cash constraints become critical.',
    features: [
      'Executive KPI summary: Total Revenue, Total Expenses, Average Runway, and Average Health Score',
      'Burn rate analysis across operating periods',
      'Revenue versus expense trend comparisons',
      'Department spending breakdown and risk distribution',
      'Interactive cross-filtering across segments and risk tiers',
    ],
    technologies: ['Tableau', 'Data Cleaning', 'Data Visualization', 'KPI Analysis', 'CSV', 'Microsoft Excel'],
    contribution:
      'Cleaned financial datasets, engineered KPI calculations, designed visual hierarchy, and published the interactive dashboard to Tableau Public.',
    reportedMetrics: [
      'Published interactive financial analytics dashboard on Tableau Public',
    ],
    githubUrl: 'https://github.com/Kaivalyaajmire07/startup-pulse-tableau-dashboard',
    liveUrl:
      'https://public.tableau.com/app/profile/kaivalya.ajmire/viz/StartupPulseBurnRateRunwayGrowthDashboard/Dashboard1',
    mainImage: {
      url: '/assets/projects/project-5-startup-pulse.png',
      caption: 'Startup Pulse Tableau Dashboard — Total Revenue, Expenses, Runway, Health Score, Risk Distribution & Burn Rate.',
      isRealScreenshot: true,
    },
    gallery: [
      {
        url: '/assets/projects/project-5-startup-pulse.png',
        caption: 'Startup Pulse interactive Tableau financial analytics dashboard.',
        isRealScreenshot: true,
      },
    ],
  },
  {
    id: 'log-analysis-agent',
    number: '06',
    title: 'Log Analysis System',
    shortTitle: 'Log Analysis System',
    category: 'Generative AI | Cloud Analytics | AI Agent',
    domainDoorId: 'genai-rag',
    timeline: 'Cloud & GenAI Project',
    description:
      'An AI chatbot that investigates Google Cloud Run (dbt-webserver-logs), dbt 1.12.4, and BigQuery log files (logs.json), answering strictly from supplied log evidence.',
    problemStatement:
      'Debugging failures across Cloud Run jobs, dbt models, and BigQuery runs requires correlating UTC timestamps, exit codes, and retries across verbose log streams without hallucinating causes.',
    features: [
      'Deterministic Python log parser computing exact PASS/ERROR/SKIP counts and run summaries in code',
      'Prompt-based long-context Gemini engine (~30k tokens) with automatic Flash model discovery and 404 fallback',
      'Dual-channel resilience: seamless fallback to a local rule-based NLQ engine when Gemini is unavailable or times out',
      'Strict evidence labels: CONFIRMED (seen in logs), INFERRED (reasonable conclusion), and UNKNOWN (insufficient evidence)',
      'Correlates failure chains over time (error → skipped steps → exit code → retry → recovery) with UTC timestamps and excerpts',
      'Prioritized HIGH / MEDIUM / LOW recommendations and follow-up support in both Streamlit chat UI and terminal chat',
    ],
    technologies: ['Python', 'Gemini API', 'Google Cloud Run', 'dbt', 'BigQuery', 'Streamlit'],
    contribution:
      'Architected the deterministic Python log parser, dual-channel Gemini + local NLQ fallback engine, CONFIRMED / INFERRED / UNKNOWN schema, and Streamlit + CLI chat interfaces.',
    reportedMetrics: [
      'Analyzed 500 log entries across 8 runs and 5 deployments (4 to 65 dbt models)',
      'Detected 26 Sep ai_bot_activity failure (9 skipped, exit code 1) and 08:22 retry recovery (19/19 pass)',
      'Surfaced 19 MissingArgumentsPropertyInGenericTestDeprecation warnings and page_views.yml typo',
    ],
    mainImage: {
      url: '/assets/projects/project-6-log-analysis-agent.jpg',
      caption: 'Log Analysis & Investigation Agent — Run overview tracking 500 log entries, 8 runs, failed runs, warnings, and deployments.',
      isRealScreenshot: true,
    },
    gallery: [
      {
        url: '/assets/projects/project-6-log-analysis-agent.jpg',
        caption: 'Run overview & investigation interface showing Cloud Run / dbt log parsing and exit status audit.',
        isRealScreenshot: true,
      },
    ],
  },
];
