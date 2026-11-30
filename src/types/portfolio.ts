export type NavSection =
  | 'home'
  | 'work'
  | 'about'
  | 'experience'
  | 'leadership'
  | 'contact';

export type DisciplineDoorId =
  | 'software-engineering'
  | 'artificial-intelligence'
  | 'cybersecurity-data'
  | 'digital-products';

// Compatibility alias for auxiliary files
export type UniverseChapter =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'leadership'
  | 'education'
  | 'contact';

export type ProjectFilterCategory =
  | 'All'
  | 'Full-Stack'
  | 'AI & ML'
  | 'Cybersecurity'
  | 'GenAI & NLP';

export type ProjectStatus = 'DEPLOYED' | 'IN DEVELOPMENT' | 'PROJECT';

export type ProjectVisualKey =
  | 'akv-nuditaranga'
  | 'clinic-management'
  | 'cyber-threat'
  | 'suspicious-url'
  | 'sentinelmind'
  | 'financial-ai';

export interface DisciplineDoor {
  id: DisciplineDoorId;
  doorNumber: string;
  title: string;
  plaqueLine1: string;
  plaqueLine2: string;
  description: string;
  featuredWork: string[];
  projectIds: string[];
  galleryIntro: string;
  finish: 'navy' | 'charcoal' | 'pine' | 'umber';
  leafPattern: 'fluted' | 'paneled';
}

export interface IdentityCapabilityGroup {
  label: string;
  items: string[];
}

export interface StoryTimelineMilestone {
  id: string;
  index: string;
  displayEra: string;
  category: string;
  role: string;
  organization: string;
  durationOrPeriod: string;
  highlightNote?: string;
  summary: string;
  bullets: string[];
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  filterCategories: Exclude<ProjectFilterCategory, 'All'>[];
  disciplines: DisciplineDoorId[];
  status: ProjectStatus;
  statusNote?: string;
  description: string;
  problemStatement: string;
  solution: string;
  contribution: string;
  longDescription?: string;
  technologies: string[];
  technologiesLabel?: string;
  languages?: string[];
  keyObjectives?: string[];
  keyFeatures?: string[];
  architectureDetails?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  flagship?: boolean;
  image?: string;
  secondaryImage?: string;
  logoImage?: string;
  galleryImages?: { src: string; caption: string }[];
  visualKey: ProjectVisualKey;
}

export interface SkillItem {
  name: string;
  badge: string;
}

export interface SkillCategoryGroup {
  id: string;
  index: string;
  title: string;
  summary: string;
  domain: 'Core Engineering' | 'AI & Data' | 'Platforms & Tools';
  iconName:
    | 'Code2'
    | 'Layout'
    | 'Server'
    | 'Smartphone'
    | 'Brain'
    | 'Sparkles'
    | 'Database'
    | 'Cloud'
    | 'Wrench'
    | 'Boxes';
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  period: string;
  type: 'Internship' | 'Independent';
  description: string;
  bullets: string[];
}

export interface LeadershipGalleryItem {
  id: string;
  title: string;
  caption: string;
  tag: string;
  image: string;
}

export interface LeadershipActivityItem {
  id: string;
  index: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  icon: 'users' | 'theater' | 'coordinator' | 'events';
}

export interface LeadershipRole {
  position: string;
  displayTitle: string;
  institution: string;
  description: string;
  contributions: string[];
  activities: LeadershipActivityItem[];
  gallery: LeadershipGalleryItem[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  duration?: string;
  date?: string;
  icon: string;
  fileUrl?: string;
  featured?: boolean;
  category: 'AI & ML' | 'Data & Systems' | 'Professional';
  skillsCovered?: string[];
}

export interface EducationDetails {
  degree: string;
  institution: string;
  university: string;
  period: string;
  graduationYear: string;
  cgpa: string;
  location: string;
  focusAreas: string[];
  history: {
    institution: string;
    degree: string;
    period: string;
    grade: string;
    type: 'degree' | 'puc' | 'sslc';
    details: string;
  }[];
}

export interface JourneyMilestone {
  year: string;
  description: string;
}

export interface AboutPillar {
  id: string;
  title: string;
  description: string;
  iconName: 'Terminal' | 'Brain' | 'Rocket' | 'Compass' | 'Users';
}
