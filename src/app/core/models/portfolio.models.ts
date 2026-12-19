export interface PersonalInfo {
  name: string;
  title: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  shortBio: string;
  fullBio: string[];
  resumeUrl: string;
  heroImage: string;
  aboutImage: string;
  collageImage: string;
  availableForHire: boolean;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  description: string;
}

export interface ProjectItem {
  number: string;
  title: string;
  technologies: string[];
  description: string;
  githubUrl?: string;
  liveUrl?: string;
  accentColor?: string;
}

export interface EducationItem {
  number: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
  location: string;
  description: string;
}

export interface CertificationItem {
  number: string;
  title: string;
  issuer: string;
  location: string;
  type: string;
}

export interface SocialPlatformItem {
  platform: string;
  handle: string;
  url: string;
  description: string;
  accentColor: string;
  iconName: string;
}

export interface NavItem {
  label: string;
  targetId: string;
}
