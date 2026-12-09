export interface AchievementItem {
  id: string;
  title: string;
  tag: string;
  description: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-team-lead',
    title: 'Team Lead — Final-Year Placement Analytics Project',
    tag: 'Leadership',
    description:
      'Led a five-member engineering team for the AI-powered student placement analytics platform, coordinating architecture, task allocation, backend APIs, and ML model delivery.',
  },
  {
    id: 'ach-hackathon',
    title: 'Runner-Up — Hackathon 2025',
    tag: 'Competition',
    description:
      'Secured Runner-Up position at Hackathon 2025 by designing and delivering an applied, data-driven solution under time constraints.',
  },
  {
    id: 'ach-ai-rag',
    title: 'Applied AI, ML & RAG Systems',
    tag: 'Engineering',
    description:
      'Built practical machine learning and Generative AI applications including Random Forest prediction with SHAP explainability, LangChain RAG overlap detection, and evidence-grounded log investigation.',
  },
  {
    id: 'ach-bi-viz',
    title: 'Interactive Power BI & Tableau Dashboards',
    tag: 'Business Intelligence',
    description:
      'Transformed raw financial, hospitality, and job-market datasets into executive dashboards with Tableau, Power BI, and Streamlit.',
  },
  {
    id: 'ach-internships',
    title: '8 Completed Industry-Supported Virtual Internships',
    tag: 'Continuous Learning',
    description:
      'Completed structured virtual internships backed by Google for Developers, AWS Academy, Altair, Zscaler, Fortinet, and EduSkills Academy across AI/ML, Data Engineering, Cloud, SQL, and Security.',
  },
  {
    id: 'ach-pipelines',
    title: 'End-to-End Dataset, API & ML Workflows',
    tag: 'Execution',
    description:
      'Worked across data preprocessing, feature engineering, FastAPI/REST API integration, SQL databases, and rapid analytical prototyping.',
  },
];
