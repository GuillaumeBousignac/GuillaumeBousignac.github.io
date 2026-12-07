export type ProjectKind = 'stage' | 'perso';
export type VisualId = 'apicil' | 'electra' | 'storm';
export type FilterId = 'tous' | ProjectKind;

export interface NavItem {
  label: string;
  to: string;
}

export interface NumberedItem {
  n: string;
  title: string;
  text: string;
}

export interface LabelValue {
  label: string;
  value: string;
}

export interface Identity {
  name: string;
  shortName: string;
  role: string;
  city: string;
  school: string;
  email: string;
  linkedin: string;
  github: string;
  cvFile: string;
  cvLabel: string;
}

export interface Repere {
  label: string;
  value: string;
  detail: string;
}

export interface Home {
  overline: string;
  intro: string;
  actions: { projects: string; cv: string; contact: string };
  portraitAlt: string;
  portraitCaption: string[];
  reperes: Repere[];
  featuredTitle: string;
  featuredLink: string;
  workTitle: string;
  work: NumberedItem[];
  closing: string;
  closingButton: string;
}

export interface ProjectDetail {
  overline: string;
  intro: string;
  visualNote: string;
  contextText: string;
  deliverables: NumberedItem[];
  research: string;
  sheet: LabelValue[];
  sheetTags: string[];
  takeaway: string;
}

export interface Project {
  slug: string;
  order: number;
  kind: ProjectKind;
  label: string;
  title: string;
  summary: string;
  context: string | null;
  objective: string | null;
  tags: string[];
  visual: VisualId | null;
  hasDetail: boolean;
  detail: ProjectDetail | null;
}

export interface ProjectsPage {
  overline: string;
  title: string;
  intro: string;
  filters: { id: FilterId; label: string }[];
  detailLink: string;
  closing: string;
}

export interface About {
  overline: string;
  title: string;
  paragraphs: string[];
  approachTitle: string;
  approach: { title: string; text: string }[];
  approachNote: string;
  techTitle: string;
  technologies: { label: string; items: string }[];
  closing: string;
  timelineTitle: string;
  timelineReplay: string;
  timelinePrev: string;
  timelineNext: string;
}

export interface ParcoursStep {
  period: string;
  short: string;
  detailPeriod: string;
  title: string;
  text: string;
  link: NavItem | null;
}

export interface ContactRow {
  label: string;
  value: string;
  href: string;
  arrow: string;
}

export interface Contact {
  overline: string;
  title: string;
  intro: string;
  rows: ContactRow[];
}

export interface Seo {
  siteTitle: string;
  description: string;
  pages: Record<string, string>;
  titleSuffix: string;
  siteUrl: string;
}

export interface Ui {
  skipLink: string;
  navLabel: string;
  homeLinkLabel: string;
  contactButton: string;
  provisional: string;
  todo: string;
  projectsFilterLabel: string;
  contextLabel: string;
  objectiveLabel: string;
  backToProjects: string;
  returnToProjects: string;
  detailSections: {
    context: string;
    deliverables: string;
    research: string;
    technologies: string;
    takeaway: string;
    sheetLabel: string;
  };
  aboutProjectsButton: string;
  timeline: { label: string; stepAria: string; prevAria: string; nextAria: string };
  notFound: { seoTitle: string; overline: string; title: string; text: string; link: string };
  visuals: {
    apicil: {
      aria: string;
      portal: string;
      portalMedium: string;
      portalShort: string;
      items: string[];
      itemsMedium: string[];
      itemsShort: string[];
    };
    electra: { aria: string; production: string; storage: string; machine: string };
    storm: { aria: string };
  };
}

export interface Content {
  identity: Identity;
  nav: NavItem[];
  home: Home;
  projects: Project[];
  projectsPage: ProjectsPage;
  about: About;
  parcours: ParcoursStep[];
  contact: Contact;
  footer: { left: string; right: string };
  seo: Seo;
  ui: Ui;
}
