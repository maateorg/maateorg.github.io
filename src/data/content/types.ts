export type Lang = 'en' | 'es';

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  title: string;
  paragraphs: string[];
  tags: string[];
  links?: Link[];
  video?: { src: string; poster: string; caption: string };
  images?: { src: string; caption: string; width: number; height: number }[];
}

export interface TimelineItem {
  when: string;
  title: string;
  text: string;
  tags?: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Certification {
  when: string;
  title: string;
  issuer: string;
  href?: string;
}

export interface Content {
  meta: { title: string; description: string };
  nav: { about: string; experience: string; projects: string; education: string; skills: string; certifications: string; contact: string };
  ui: { switchLang: string; light: string; dark: string; scroll: string; more: string; close: string };
  hero: { name: string; tagline: string };
  about: {
    title: string;
    lead: string;
    body: string;
    facts: { value: string; label: string }[];
    cta: { projects: string; cv: string };
  };
  experience: { title: string; items: TimelineItem[] };
  projects: {
    title: string;
    intro: string;
    items: Project[];
    note: string;
    all: { title: string; intro: string; github: string; site: string };
  };
  education: { title: string; items: TimelineItem[] };
  skills: { title: string; groups: SkillGroup[] };
  certifications: { title: string; items: Certification[] };
  contact: { title: string; text: string; location: string };
}
