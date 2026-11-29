/**
 * Centralized TypeScript type definitions for the Mohamed Medhat Portfolio application.
 * Defines the local content shapes used by the static site.
 * @module Types
 */

/**
 * Personal Information containing bio, taglines, contacts, and CV link.
 */
export interface PersonalInfo {
  id: string;
  name: string | null;
  tagline: string | null;
  about: string | null;
  vision: string | null;
  mission: string | null;
  quote: string | null;
  email: string | null;
  phone: string | null;
  location: string | null;
  linkedin_url: string | null;
  github_url: string | null;
  huggingface_url: string | null;
  cv_url: string | null;
  profile_image_url: string | null;
}

/**
 * Individual skill item details.
 */
export interface SkillItem {
  name: string;
  icon: string;
  color: "primary";
}

/**
 * Skill group categorizing multiple skills together.
 */
export interface Skill {
  id: string;
  title: string | null;
  layout: "pills" | "list" | null;
  is_full_width: boolean | null;
  items: SkillItem[] | null;
}

/**
 * Skill group shape representation. Alias to Skill.
 */
export type SkillGroup = Skill;

/**
 * Professional work experience or internship entry.
 */
export interface Experience {
  id: string;
  title: string | null;
  organization: string | null;
  period: string | null;
  description: string | null;
  bullets: string[] | null;
}

/**
 * Project detail representing professional or personal works.
 */
export interface Project {
  id: string;
  title: string | null;
  type: string | null;
  description: string | null;
  bullets: string[] | null;
  tags: string[] | null;
  live_url: string | null;
  github_url: string | null;
  links?: ProjectLink[];
  image_url: string | null;
  icon: string | null;
  featured: boolean | null;
}

/** Additional public links associated with a portfolio project. */
export interface ProjectLink {
  label: string;
  url: string;
  kind?: "github" | "external";
}

/**
 * Academic education background entry.
 */
export interface Education {
  id: string;
  degree: string | null;
  institution: string | null;
  location: string | null;
  year: string | null;
  description: string | null;
  bullets: string[] | null;
}

/**
 * Professional certification or credentials record.
 */
export interface Certification {
  id: string;
  name: string | null;
  issuer: string | null;
  year: string | null;
  description: string | null;
  image_url: string | null;
  icon: string | null;
  link: string | null;
}

/** Public community leadership entry shown in the volunteer timeline. */
export interface VolunteerEntry {
  id: string;
  season: string;
  year: string;
  title: string;
  description: string;
  achievements: string[];
}
