export interface SkillCategory {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  orbitRadius: number;
  nodeShape: 'octahedron' | 'icosahedron' | 'dodecahedron' | 'torus' | 'box' | 'cone' | 'sphere';
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    shortTitle: 'Languages',
    description: 'Core languages for analytical scripting, querying relational data, and software engineering.',
    orbitRadius: 2.0,
    nodeShape: 'octahedron',
    items: ['Python', 'SQL', 'Core Java', 'R'],
  },
  {
    id: 'data-science',
    title: 'Data Science & Analytics',
    shortTitle: 'Data Science',
    description: 'End-to-end data preparation, statistical investigation, feature creation, and analytical reasoning.',
    orbitRadius: 2.35,
    nodeShape: 'icosahedron',
    items: [
      'Exploratory Data Analysis',
      'Data Cleaning',
      'Data Preprocessing',
      'ETL',
      'Feature Engineering',
      'Statistical Analysis',
      'Data Interpretation',
      'Pattern Recognition',
      'Business Analytics',
      'Pandas',
      'NumPy',
    ],
  },
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    shortTitle: 'AI & ML',
    description: 'Predictive modeling, clustering, model evaluation, and explainable ML pipelines.',
    orbitRadius: 2.7,
    nodeShape: 'dodecahedron',
    items: [
      'Supervised Learning',
      'Unsupervised Learning',
      'Classification',
      'Regression',
      'Clustering',
      'Random Forest',
      'K-Means',
      'Scikit-learn',
      'PyTorch',
      'SHAP',
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI',
    shortTitle: 'GenAI & RAG',
    description: 'Retrieval-augmented workflows, semantic similarity search, and LLM-driven reasoning systems.',
    orbitRadius: 3.05,
    nodeShape: 'torus',
    items: [
      'Large Language Models',
      'RAG',
      'LangChain',
      'Semantic Search',
      'NLP',
    ],
  },
  {
    id: 'visualization',
    title: 'Data Visualization',
    shortTitle: 'Visualization',
    description: 'Executive dashboards, KPI storytelling, interactive filtering, and visual analytics.',
    orbitRadius: 3.4,
    nodeShape: 'cone',
    items: ['Power BI', 'DAX', 'Tableau', 'Streamlit', 'Matplotlib'],
  },
  {
    id: 'backend',
    title: 'Full Stack & Backend APIs',
    shortTitle: 'Full Stack',
    description: 'Frontend interfaces with HTML, CSS, and React.js paired with FastAPI, PostgreSQL, and JSON APIs.',
    orbitRadius: 3.75,
    nodeShape: 'box',
    items: ['HTML', 'CSS', 'React.js', 'FastAPI', 'REST APIs', 'PostgreSQL', 'JSON'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    shortTitle: 'Tools & IDEs',
    description: 'Version control, collaborative workflows, and notebook-to-production environments.',
    orbitRadius: 4.1,
    nodeShape: 'sphere',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Google Colab'],
  },
];
