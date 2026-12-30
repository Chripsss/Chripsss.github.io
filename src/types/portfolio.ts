export type ProjectCategory =
  | 'Research'
  | 'Simulations'
  | 'Coding & Embedded'
  | 'CAD Projects';

export type InteractiveWidgetId =
  | 'tto-transport'
  | 'anatase-crystal'
  | 'magnetron-sputterer'
  | 'hot-press-abstract'
  | 'thermotalkers-assembly'
  | 'rhac-eis'
  | 'cnt-stress-strain'
  | 'cnt-atomistic'
  | 'fcc-copper-mechanics'
  | 'cad-sandbox';

export interface HeroSlide {
  id: string;
  tabLabel: string;
  kicker: string;
  title: string;
  summary: string;
  metric: string;
  mediaType: 'image' | 'video' | '3d';
  mediaSrc: string;
  posterSrc?: string;
  widgetId?: InteractiveWidgetId;
  routeSlug?: string;
  modalId?: string;
  ctaLabel: string;
}

export interface KpiMetric {
  value: string;
  label: string;
  sublabel?: string;
}

export interface MetadataItem {
  label: string;
  value: string;
}

export interface FigureItem {
  src: string;
  alt: string;
  figLabel: string;
  caption: string;
  credit?: string;
  aspect?: string;
  mediaType?: 'image' | 'video';
  poster?: string;
}

export interface SpecTable {
  title?: string;
  columns: string[];
  rows: string[][];
  caption?: string;
}

export interface ProjectSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
  figures?: FigureItem[];
  table?: SpecTable;
  widget?: InteractiveWidgetId;
}

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FlagshipProject {
  slug: string;
  category: ProjectCategory;
  title: string;
  shortTitle: string;
  subtitle: string;
  cardSummary: string;
  coverSrc: string;
  coverAlt: string;
  coverType?: 'image' | 'video' | '3d';
  coverPoster?: string;
  coverWidget?: InteractiveWidgetId;
  kpis: KpiMetric[];
  metadata: MetadataItem[];
  recognition?: string;
  links?: ProjectLink[];
  sections: ProjectSection[];
  acknowledgments?: string;
}

export interface SecondaryProject {
  id: string;
  category: ProjectCategory;
  title: string;
  summary: string;
  thumbnailSrc: string;
  thumbnailAlt: string;
  thumbnailType?: 'image' | 'video';
  thumbnailPoster?: string;
  tags: string[];
  figures: FigureItem[];
  paragraphs: string[];
  widget?: InteractiveWidgetId;
  links?: { label: string; href: string }[];
}

export interface PublicationItem {
  id: string;
  type: string;
  status: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  doi?: string;
  url?: string;
  summary: string;
  bibtex: string;
  apa: string;
}

export interface HonorItem {
  date: string;
  badge?: string;
  title: string;
  org: string;
  url?: string;
  linkText?: string;
  detail: string;
}

export interface PartnerLogoItem {
  name: string;
  role: string;
  logoSrc?: string;
  monogram?: string;
  url?: string;
}

export interface ThermotalkersShowcaseData {
  kicker: string;
  title: string;
  subtitle: string;
  heroImageSrc: string;
  heroImageAlt: string;
  componentsImageSrc: string;
  componentsImageAlt: string;
  demoVideoSrc: string;
  demoPosterSrc: string;
  wiringImageSrc: string;
  wiringImageAlt: string;
  metrics: KpiMetric[];
  sponsors: PartnerLogoItem[];
  deviceTitle: string;
  deviceSubtitle: string;
  devicePoints: string[];
  projectTitle: string;
  projectSubtitle: string;
  projectPoints: string[];
  routeSlug: string;
  ctaLabel: string;
}

export interface RapidCadShowcaseData {
  kicker: string;
  title: string;
  subtitle: string;
  heroImageSrc: string;
  heroImageAlt: string;
  logoImageSrc: string;
  logoImageAlt: string;
  workshopImageSrc: string;
  workshopImageAlt: string;
  winnersImageSrc: string;
  winnersImageAlt: string;
  stageImageSrc: string;
  stageImageAlt: string;
  metrics: KpiMetric[];
  partners: PartnerLogoItem[];
  phase1Title: string;
  phase1Subtitle: string;
  phase1Points: string[];
  phase2Title: string;
  phase2Subtitle: string;
  phase2Points: string[];
  routeSlug: string;
  ctaLabel: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  gpa: string;
  highlights: string[];
}

export interface CadAssemblyItem {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  software: string[];
  summary: string;
  modelUrl?: string;
  specs: MetadataItem[];
  dropInNote?: string;
}

export interface CadGalleryItem {
  id: string;
  title: string;
  filename: string;
  software: string;
  category: string;
  summary: string;
  previewSrc: string;
  previewAlt: string;
  fileSizeKb: string;
  detailModal?: SecondaryProject;
}

export interface CadHighlightItem {
  id: string;
  kicker: string;
  title: string;
  period: string;
  summary: string;
  metrics: KpiMetric[];
  details: string[];
  tags: string[];
}

export interface ProfileInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  portraitSrc: string;
  heroKicker: string;
  heroRole: string;
  heroThesis: string;
  education: EducationItem[];
  skills: SkillGroup[];
  languages: string[];
}
