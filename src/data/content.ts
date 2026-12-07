/**
 * Point d'entrée unique des contenus : lit docs/content.json (source de vérité)
 * et le présente avec des types stricts. Aucun texte ne doit être écrit en dur ailleurs.
 */
import raw from '../../docs/content.json';
import type { CodeLanguage, Content, FilterId, Project, ProjectDetail, ProjectKind, VisualId } from './types';

const KINDS: readonly ProjectKind[] = ['stage', 'perso'];
const VISUALS: readonly VisualId[] = ['apicil', 'electra', 'storm'];
const FILTERS: readonly FilterId[] = ['tous', 'stage', 'perso'];
const LANGUAGES: readonly CodeLanguage[] = ['java', 'json', 'toml', 'yaml'];

function fail(message: string): never {
  throw new Error(`docs/content.json : ${message}`);
}

function asKind(value: string, slug: string): ProjectKind {
  return (KINDS as readonly string[]).includes(value)
    ? (value as ProjectKind)
    : fail(`type de projet inconnu « ${value} » (${slug})`);
}

function asVisual(value: string | null, slug: string): VisualId | null {
  if (value === null) return null;
  return (VISUALS as readonly string[]).includes(value)
    ? (value as VisualId)
    : fail(`visuel inconnu « ${value} » (${slug})`);
}

function asFilter(value: string): FilterId {
  return (FILTERS as readonly string[]).includes(value)
    ? (value as FilterId)
    : fail(`filtre inconnu « ${value} »`);
}

function asLanguage(value: string, slug: string): CodeLanguage {
  return (LANGUAGES as readonly string[]).includes(value)
    ? (value as CodeLanguage)
    : fail(`langage de code inconnu « ${value} » (${slug})`);
}

type RawDetail = Omit<ProjectDetail, 'links' | 'codeIntro' | 'code'> & {
  links?: ProjectDetail['links'];
  codeIntro?: string;
  code?: { title: string; label: string; language: string; code: string; caption: string }[];
};

/** Les rubriques facultatives (liens, blocs de code) prennent une valeur vide par défaut. */
function asDetail(d: RawDetail | null, slug: string): ProjectDetail | null {
  if (d === null) return null;
  return {
    ...d,
    links: d.links ?? [],
    codeIntro: d.codeIntro ?? '',
    code: (d.code ?? []).map((c) => ({ ...c, language: asLanguage(c.language, slug) })),
  };
}

const projects: Project[] = raw.projects
  .map((p) => ({
    slug: p.slug,
    order: p.order,
    kind: asKind(p.kind, p.slug),
    label: p.label,
    title: p.title,
    summary: p.summary,
    context: 'context' in p ? p.context : null,
    objective: 'objective' in p ? p.objective : null,
    tags: p.tags,
    visual: asVisual(p.visual, p.slug),
    hasDetail: p.hasDetail,
    detail: asDetail(p.detail as RawDetail | null, p.slug),
  }))
  .sort((a, b) => a.order - b.order);

export const content: Content = {
  identity: raw.identity,
  nav: raw.nav,
  home: raw.home,
  projects,
  projectsPage: {
    ...raw.projectsPage,
    filters: raw.projectsPage.filters.map((f) => ({ id: asFilter(f.id), label: f.label })),
  },
  about: raw.about,
  parcours: raw.parcours,
  contact: raw.contact,
  footer: raw.footer,
  seo: raw.seo,
  ui: raw.ui,
};

export const { identity, nav, home, projectsPage, about, parcours, contact, footer, seo, ui } = content;
export { projects };

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug && p.hasDetail);
}

export function projectPath(project: Project): string {
  return `/projets/${project.slug}`;
}

/** Remplace les jetons {clé} d'un gabarit de texte. */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
}
