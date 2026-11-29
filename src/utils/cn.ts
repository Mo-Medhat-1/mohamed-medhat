import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility helper to conditionally join and merge Tailwind CSS class names.
 * Uses clsx for conditional evaluation and tailwind-merge to clean up conflicting classes.
 * 
 * @param {...ClassValue[]} inputs - Array of class names, conditional expressions, or objects.
 * @returns {string} The merged and cleaned single string of class names.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
