export interface EducationEntry {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  location: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  year: string;
}

export const EDUCATION: EducationEntry[] = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Artificial Intelligence and Data Science with Minor in Software Development',
    institution: 'P. R. Pote Patil College of Engineering and Management',
    location: 'Amravati, Maharashtra, India',
    duration: '2023 – 2027 (Present)',
    scoreLabel: 'CGPA',
    scoreValue: '8.3 / 10',
    year: '2023–2027',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    specialization: 'Science Stream',
    institution: 'Rashtriya Junior College of Science',
    location: 'Achalpur, Maharashtra, India',
    duration: '2023',
    scoreLabel: 'Percentage',
    scoreValue: '75%',
    year: '2023',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    specialization: 'Secondary Education',
    institution: 'Subodh High School',
    location: 'Achalpur, Maharashtra, India',
    duration: '2021',
    scoreLabel: 'Percentage',
    scoreValue: '82%',
    year: '2021',
  },
];
