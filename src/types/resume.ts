export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  address?: string;
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  description: string[];
}

export interface Project {
  id: string;
  name: string;
  technologies: string[];
  period: string;
  description: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  location: string;
  period: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  experiences: Experience[];
  projects: Project[];
  educations: Education[];
  skills: SkillGroup[];
}

export interface TemplateConfig {
  fontFamily: string;
  primaryColor: string;
  lineHeight: number;
  fontSize: number;
}

export interface TemplateProps {
  data: ResumeData;
  config: TemplateConfig;
}
