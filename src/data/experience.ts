export interface InternshipEntry {
  id: string;
  title: string;
  organization: string;
  programType: 'Completed Virtual Internship';
  period: string;
  year: string;
  duration: string;
  focusAreas: string[];
  summary: string;
}

export const INTERNSHIPS: InternshipEntry[] = [
  {
    id: 'sql-dbms-2026',
    title: 'SQL and Database Management Systems With Project Virtual Internship',
    organization: 'EduSkills Academy',
    programType: 'Completed Virtual Internship',
    period: 'April – June 2026',
    year: '2026',
    duration: '8 weeks',
    focusAreas: ['SQL', 'Relational Schema Design', 'Database Management', 'Project Implementation'],
    summary:
      'Completed an 8-week project-oriented virtual internship focused on SQL querying, relational database modeling, and DBMS workflows.',
  },
  {
    id: 'java-fullstack-2026',
    title: 'Java Full Stack Development With Project Virtual Internship',
    organization: 'EduSkills Academy',
    programType: 'Completed Virtual Internship',
    period: 'January – March 2026',
    year: '2026',
    duration: '10 weeks',
    focusAreas: ['Core Java', 'Full Stack Architecture', 'Project Delivery'],
    summary:
      'Completed a 10-week guided virtual internship building full-stack Java components and end-to-end application modules.',
  },
  {
    id: 'fortinet-sec-2025',
    title: 'Network Security Associate Virtual Internship',
    organization: 'Fortinet / AICTE EduSkills',
    programType: 'Completed Virtual Internship',
    period: 'October – December 2025',
    year: '2025',
    duration: '10 weeks',
    focusAreas: ['Network Security', 'Firewall Concepts', 'Threat Mitigation'],
    summary:
      'Completed a 10-week Fortinet-supported virtual internship covering foundational network security principles and perimeter defense.',
  },
  {
    id: 'altair-ds-2025',
    title: 'Data Science Master Virtual Internship',
    organization: 'Altair / AICTE EduSkills',
    programType: 'Completed Virtual Internship',
    period: 'July – September 2025',
    year: '2025',
    duration: '10 weeks',
    focusAreas: ['Data Science', 'Predictive Modeling', 'Data Preparation', 'ML Workflows'],
    summary:
      'Completed a 10-week Altair-supported virtual internship applying data exploration, feature workflows, and machine learning techniques.',
  },
  {
    id: 'zscaler-net-2025',
    title: 'Networking Virtual Internship',
    organization: 'Zscaler / AICTE EduSkills',
    programType: 'Completed Virtual Internship',
    period: 'April – June 2025',
    year: '2025',
    duration: '10 weeks',
    focusAreas: ['Cloud Networking', 'Zero Trust Fundamentals', 'Routing & Traffic Flow'],
    summary:
      'Completed a 10-week Zscaler-supported virtual internship studying enterprise networking and modern cloud security architecture.',
  },
  {
    id: 'google-aiml-2025',
    title: 'AI-ML Virtual Internship',
    organization: 'Google for Developers / AICTE EduSkills',
    programType: 'Completed Virtual Internship',
    period: 'January – March 2025',
    year: '2025',
    duration: '10 weeks',
    focusAreas: ['Artificial Intelligence', 'Machine Learning', 'Model Training'],
    summary:
      'Completed a 10-week India Edu Program virtual internship supported by Google for Developers, strengthening applied AI and ML fundamentals.',
  },
  {
    id: 'aws-cloud-2024',
    title: 'Cloud Virtual Internship',
    organization: 'AWS Academy / AICTE EduSkills',
    programType: 'Completed Virtual Internship',
    period: 'October – December 2024',
    year: '2024',
    duration: '10 weeks',
    focusAreas: ['Cloud Architecture', 'AWS Core Services', 'Scalable Infrastructure'],
    summary:
      'Completed a 10-week AWS Academy curriculum virtual internship covering cloud computing foundations, storage, and compute services.',
  },
  {
    id: 'aws-data-eng-2024',
    title: 'Data Engineering Virtual Internship',
    organization: 'AWS Academy / AICTE EduSkills',
    programType: 'Completed Virtual Internship',
    period: 'July – September 2024',
    year: '2024',
    duration: '10 weeks',
    focusAreas: ['Data Pipelines', 'ETL Concepts', 'Cloud Data Engineering'],
    summary:
      'Completed a 10-week AWS Academy curriculum virtual internship focused on data ingestion, transformation pipelines, and analytical storage.',
  },
];
