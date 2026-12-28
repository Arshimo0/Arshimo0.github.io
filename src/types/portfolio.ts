export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
  cvUrl: string;
}

export interface PersonalInfo {
  name: string;
  initials: string;
  role: string;
  location: string;
  statusNote: string;
  summary: string;
  avatarUrl?: string;
  avatarAlt?: string;
  links: SocialLinks;
}

export interface ResearchInterest {
  title: string;
  description: string;
}

export interface ResearchSectionData {
  overview: string;
  interests: ResearchInterest[];
}

export interface EducationEntry {
  institution: string;
  institutionShort: string;
  degree: string;
  field: string;
  location: string;
  expectedGraduation: string;
  gpa: string;
  gpaScale: string;
  rankLabel: string;
  rankDetail: string;
  creditsCompleted: string;
  coursework: string[];
}

export type ProjectCategory = 'AI / Vision' | 'Systems' | 'Architecture' | 'Security';

export interface ProjectItem {
  id: string;
  title: string;
  date: string;
  category: ProjectCategory;
  featured: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
  /** Replace undefined with the live GitHub repository URL when published. */
  repoUrl?: string;
  /** Optional link to paper, report, slides, or live demo. */
  demoUrl?: string;
  /** Set true for your B.Sc. thesis entry when ready. */
  isThesis?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  organizationShort?: string;
  location: string;
  period: string;
  type: 'Industry' | 'Academic';
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface PortfolioData {
  personal: PersonalInfo;
  navItems: NavItem[];
  research: ResearchSectionData;
  education: EducationEntry[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillCategory[];
}
