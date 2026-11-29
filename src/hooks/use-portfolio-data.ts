import { FALLBACK_PERSONAL_INFO } from "@/constants/fallback-data";
import {
  PORTFOLIO_CERTIFICATIONS,
  PORTFOLIO_EDUCATION,
  PORTFOLIO_EXPERIENCE,
  PORTFOLIO_PROJECTS,
  PORTFOLIO_SKILLS,
  PORTFOLIO_VOLUNTEER,
} from "@/data/portfolio";

/**
 * Small synchronous hooks for local portfolio content.
 * They preserve a stable component API while keeping the page fully static.
 * @module PortfolioHooks
 */

/**
 * Hook to retrieve Mohamed's Personal Info bio details.
 * @returns {{ data: PersonalInfo }} Static personal information.
 */
export const usePersonalInfo = () => ({ data: FALLBACK_PERSONAL_INFO });

/**
 * Hook to retrieve Mohamed's technical and soft skills.
 * @returns {{ data: typeof PORTFOLIO_SKILLS }} Static skill groups.
 */
export const useSkills = () => ({ data: PORTFOLIO_SKILLS });

/**
 * Hook to retrieve Mohamed's work experiences list.
 * @returns {{ data: typeof PORTFOLIO_EXPERIENCE }} Static experience entries.
 */
export const useExperiences = () => ({ data: PORTFOLIO_EXPERIENCE });

/**
 * Hook to retrieve Mohamed's featured projects.
 * @returns {{ data: typeof PORTFOLIO_PROJECTS }} Static project entries.
 */
export const useProjects = () => ({ data: PORTFOLIO_PROJECTS });

/**
 * Hook to retrieve Mohamed's academic degrees.
 * @returns {{ data: typeof PORTFOLIO_EDUCATION }} Static education entries.
 */
export const useEducation = () => ({ data: PORTFOLIO_EDUCATION });

/**
 * Hook to retrieve Mohamed's professional certifications.
 * @returns {{ data: typeof PORTFOLIO_CERTIFICATIONS }} Static certification entries.
 */
export const useCertifications = () => ({ data: PORTFOLIO_CERTIFICATIONS });

/** @returns {{ data: typeof PORTFOLIO_VOLUNTEER }} Static volunteer entries. */
export const useVolunteer = () => ({ data: PORTFOLIO_VOLUNTEER });
