
export interface TimelineItem {
  period: string;
  title: string;
  institution: string;
  description: string[] | string;
}

export interface Project {
  title: string;
  date?: string;
  description: string;
  techStack: string[];
}

export interface Skill {
  name: string;
  category: string;
}

export interface Certification {
    name: string;
    issuer: string;
}

export interface Achievement {
    name: string;
    description: string;
}