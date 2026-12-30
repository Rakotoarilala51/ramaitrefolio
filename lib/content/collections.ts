import { stack } from "@/constants/stack";
import type { About } from "@/data/about";
import type { Blog } from "@/data/blogs";
import type { Certification } from "@/data/certifications";
import type { ContactInfo } from "@/data/contact";
import type { Contribution } from "@/data/contributions";
import type { CurrentlyItem } from "@/data/currently";
import type { NavItem } from "@/data/navItems";
import type { Project } from "@/data/projects";
import type { SiteConfig } from "@/data/site";
import type { Social } from "@/data/socials";
import type { TimelineItem } from "@/data/timeline";
import type { Tournament } from "@/data/tournaments";
import type { WorkExperience } from "@/data/workExperience";

export type SiteContent = Omit<
  SiteConfig,
  "buildingIntro" | "buildingLinks" | "buildingOutro"
>;

/** Collections: ordered lists of entries. */
export type ListContent = {
  projects: Project;
  experience: WorkExperience;
  contributions: Contribution;
  certifications: Certification;
  tournaments: Tournament;
  techStack: { name: string };
  currently: CurrentlyItem;
  timeline: TimelineItem;
  blogs: Blog;
  navItems: NavItem;
  socials: Social;
};

/** Singletons: exactly one entry. */
export type SingleContent = {
  site: SiteContent;
  about: About;
  contact: ContactInfo;
};

export type ContentMap = ListContent & SingleContent;
export type CollectionKey = keyof ContentMap;

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "date"
  | "email"
  | "url"
  | "image"
  | "file"
  | "select"
  | "multiselect"
  | "lines";

export type Field<Name extends string = string> = {
  name: Name;
  label: string;
  type: FieldType;
  optional?: boolean;
  options?: string[];
  hint?: string;
};

export type Collection<K extends CollectionKey = CollectionKey> = {
  label: string;
  single?: boolean;
  /** Field shown as the entry's title in the admin list. */
  title: keyof ContentMap[K] & string;
  subtitle?: keyof ContentMap[K] & string;
  fields: Field<keyof ContentMap[K] & string>[];
};

const technologies = Object.keys(stack);

export const collections: { [K in CollectionKey]: Collection<K> } = {
  site: {
    label: "Général",
    single: true,
    title: "name",
    fields: [
      { name: "name", label: "Nom", type: "text" },
      { name: "avatar", label: "Avatar", type: "image" },
      { name: "tagline", label: "Accroche", type: "text" },
      {
        name: "highlight",
        label: "Fin de l'accroche",
        type: "text",
        hint: "Affichée en couleur",
      },
      { name: "description", label: "Présentation", type: "textarea" },
      { name: "cvUrl", label: "CV (PDF)", type: "file" },
      { name: "footerNote", label: "Pied de page", type: "text" },
    ],
  },
  about: {
    label: "À propos",
    single: true,
    title: "role",
    fields: [
      {
        name: "role",
        label: "Rôle",
        type: "text",
        hint: "Complète « Hey! I'm … and I'm a … »",
      },
      { name: "intro", label: "Introduction", type: "textarea" },
      { name: "body", label: "Second paragraphe", type: "textarea" },
    ],
  },
  contact: {
    label: "Contact",
    single: true,
    title: "email",
    fields: [
      { name: "email", label: "E-mail", type: "email" },
      { name: "twitter", label: "Twitter", type: "url" },
      { name: "github", label: "GitHub", type: "url" },
    ],
  },
  projects: {
    label: "Projets",
    title: "title",
    subtitle: "description",
    fields: [
      { name: "title", label: "Titre", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "href", label: "Code source", type: "url" },
      { name: "demo", label: "Démo", type: "url", optional: true },
      { name: "image", label: "Image", type: "image" },
      {
        name: "stack",
        label: "Technologies",
        type: "multiselect",
        options: technologies,
        optional: true,
      },
    ],
  },
  experience: {
    label: "Expériences",
    title: "company",
    subtitle: "title",
    fields: [
      { name: "title", label: "Poste", type: "text" },
      { name: "company", label: "Entreprise", type: "text" },
      { name: "location", label: "Lieu", type: "text" },
      {
        name: "period",
        label: "Période",
        type: "text",
        hint: "Ex. Sep 2025 - Aug 2026",
      },
      { name: "logo", label: "Logo", type: "image" },
      { name: "bullets", label: "Missions", type: "lines" },
    ],
  },
  contributions: {
    label: "Contributions",
    title: "repo",
    subtitle: "prTitle",
    fields: [
      { name: "repo", label: "Dépôt", type: "text", hint: "owner/repo" },
      { name: "repoUrl", label: "URL du dépôt", type: "url" },
      { name: "prTitle", label: "Titre de la PR", type: "text" },
      { name: "prUrl", label: "URL de la PR", type: "url" },
      { name: "description", label: "Description", type: "textarea" },
      {
        name: "status",
        label: "Statut",
        type: "select",
        options: ["Open", "Merged", "Committed"],
      },
    ],
  },
  certifications: {
    label: "Certifications",
    title: "title",
    subtitle: "issuer",
    fields: [
      { name: "title", label: "Titre", type: "text" },
      { name: "issuer", label: "Organisme", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "href", label: "Lien du certificat", type: "url", optional: true },
    ],
  },
  tournaments: {
    label: "Tournois",
    title: "name",
    subtitle: "rank",
    fields: [
      { name: "name", label: "Nom", type: "text" },
      { name: "rank", label: "Classement", type: "text" },
      { name: "year", label: "Année", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
    ],
  },
  techStack: {
    label: "Technologies",
    title: "name",
    fields: [
      {
        name: "name",
        label: "Technologie",
        type: "select",
        options: technologies,
        hint: "Une nouvelle technologie nécessite une icône dans constants/stack.tsx",
      },
    ],
  },
  currently: {
    label: "En ce moment",
    title: "label",
    subtitle: "value",
    fields: [
      { name: "label", label: "Libellé", type: "text" },
      { name: "value", label: "Valeur", type: "text" },
    ],
  },
  timeline: {
    label: "Parcours",
    title: "year",
    subtitle: "items",
    fields: [
      { name: "year", label: "Année", type: "number" },
      { name: "items", label: "Étapes", type: "lines" },
    ],
  },
  blogs: {
    label: "Blog",
    title: "title",
    subtitle: "description",
    fields: [
      { name: "title", label: "Titre", type: "text" },
      { name: "slug", label: "Slug", type: "text" },
      { name: "author", label: "Auteur", type: "text" },
      { name: "date", label: "Date", type: "date" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "image", label: "Image", type: "image" },
    ],
  },
  navItems: {
    label: "Menu",
    title: "label",
    subtitle: "href",
    fields: [
      { name: "label", label: "Libellé", type: "text" },
      { name: "href", label: "Lien", type: "url" },
    ],
  },
  socials: {
    label: "Réseaux sociaux",
    title: "label",
    subtitle: "href",
    fields: [
      { name: "label", label: "Libellé", type: "text" },
      { name: "href", label: "Lien", type: "url" },
      {
        name: "icon",
        label: "Icône",
        type: "select",
        options: ["twitter", "linkedin", "github"],
      },
    ],
  },
};

export const collectionKeys = Object.keys(collections) as CollectionKey[];

export function isCollectionKey(value: string): value is CollectionKey {
  return Object.hasOwn(collections, value);
}

/** Key-agnostic view, for code that handles any collection. */
export function getCollection(key: CollectionKey) {
  const { label, single = false, title, subtitle, fields } = collections[key];
  return { label, single, title, subtitle, fields } as {
    label: string;
    single: boolean;
    title: string;
    subtitle?: string;
    fields: Field[];
  };
}
