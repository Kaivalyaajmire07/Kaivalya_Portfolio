export interface ProfileData {
  name: string;
  shortName: string;
  headlineRole: string;
  rotatingRoles: string[];
  identityLine: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  portraitUrl: string;
  resumes: {
    label: string;
    focus: string;
    url: string;
  }[];
  primarySpecializations: string[];
  secondarySpecializations: string[];
  softSkills: string[];
  aboutParagraphs: string[];
}

export const PROFILE: ProfileData = {
  name: 'Kaivalya Mohan Ajmire',
  shortName: 'Kaivalya',
  headlineRole: 'AI & Data Science Engineer',
  rotatingRoles: [
    'AI & Data Science Engineer',
    'Data Science',
    'Data Analytics',
    'Machine Learning',
    'Full Stack Developer',
    'Python & FastAPI',
  ],
  identityLine: 'Data Science | Data Analytics | Artificial Intelligence | Machine Learning',
  tagline: 'Turning Data into Insights. Building Intelligence into Solutions.',
  location: 'Amravati, Maharashtra, India',
  email: 'ajmirekaivalya@gmail.com',
  phone: '+91 84830 38166',
  linkedin: 'https://www.linkedin.com/in/kaivalya-mohan-ajmire-ab05bb290/',
  github: 'https://github.com/Kaivalyaajmire07',
  portraitUrl: '/assets/profile/kaivalya-portrait.jpg',
  resumes: [
    {
      label: 'Resume — AI / ML & Systems',
      focus: 'Placement Analytics, Redundant Effort Radar & AI Job Search',
      url: '/assets/resumes/Kaivalya_Ajmire_Resume_AI_ML.pdf',
    },
    {
      label: 'Resume — Data Analytics & BI',
      focus: 'Placement Analytics, Startup Pulse Tableau & Restaurant Power BI',
      url: '/assets/resumes/Kaivalya_Ajmire_Resume_Analytics.pdf',
    },
  ],
  primarySpecializations: [
    'Data Science',
    'Data Analytics',
    'Artificial Intelligence',
    'Machine Learning',
    'Business Intelligence',
  ],
  secondarySpecializations: [
    'Generative AI & RAG',
    'Python Development',
    'Full-Stack Development',
    'Business Analytics',
    'Data Visualization',
    'Backend Development',
    'REST APIs',
    'Data Engineering',
  ],
  softSkills: [
    'Problem Solving',
    'Analytical Thinking',
    'Communication',
    'Team Collaboration',
    'Adaptability',
    'Time Management',
    'Team Leadership',
  ],
  aboutParagraphs: [
    'I am Kaivalya Mohan Ajmire, a final-year Bachelor of Technology student specializing in Artificial Intelligence and Data Science with a Minor in Software Development at P. R. Pote Patil College of Engineering and Management, Amravati.',
    'My core focus lies in Data Science, Data Analytics, Artificial Intelligence, and Machine Learning. I enjoy exploring raw datasets, uncovering patterns, developing predictive models, building RAG-powered applications, and designing interactive BI dashboards that turn complex metrics into clear business decisions.',
    'In practical engineering work, I have led a 5-member team on an AI-powered student placement analytics platform, built semantic duplicate-detection pipelines with LangChain, created live job-matching dashboards via Streamlit, and analyzed financial and operational datasets in Tableau and Power BI using Python, SQL, Pandas, NumPy, Scikit-learn, and FastAPI.',
    'Alongside academic projects, I have completed multiple industry-supported virtual internships and certifications backed by Google for Developers, AWS Academy, Altair, Zscaler, Fortinet, NPTEL (IIT Madras & IIT Kharagpur), Spoken Tutorial (IIT Bombay), and Tata Forage.',
  ],
};
