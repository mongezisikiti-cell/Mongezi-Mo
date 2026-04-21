import {clsx, type ClassValue} from 'clsx';
import {twMerge} from 'tailwind-merge';

/**
 * Merges Tailwind CSS classes with clsx and tailwind-merge.
 * This is a standard utility for conditional class mapping.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
