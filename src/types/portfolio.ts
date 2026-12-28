export interface NavItem {
  label: string;
  to: string;
}

export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
  /** TODO: Replace placeholder with your Telegram profile URL (e.g. https://t.me/@your_username). */
  telegram: string;
}

export interface PersonalInfo {
  name: string;
  initials: string;
  subtitle: string;
  role: string;
  affiliation: string;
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

export interface ResearchExperienceItem {
  id: string;
  title: string;
  affiliation: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
  /** Optional link to a related project detail page (by slug). */
  projectSlug?: string;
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

export interface ProjectLinks {
  /** Replace undefined with the live GitHub repository URL when published. */
  repo?: string;
  /** Optional link to paper, report, slides, or live demo. */
  demo?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  date: string;
  category: ProjectCategory;
  featured: boolean;
  summary: string;
  overview: string;
  architectureOrApproach: string[];
  keyHighlights: string[];
  tags: string[];
  links: ProjectLinks;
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

export interface LanguageEntry {
  name: string;
  proficiency: string;
  note?: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  navItems: NavItem[];
  aboutParagraphs: string[];
  research: ResearchSectionData;
  researchExperience: ResearchExperienceItem[];
  education: EducationEntry[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillCategory[];
  languages: LanguageEntry[];
}
