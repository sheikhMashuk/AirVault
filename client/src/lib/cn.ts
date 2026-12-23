import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Builds a class string from strings, arrays and `{ 'class': condition }` objects, then
 * resolves Tailwind conflicts so later classes win. That is what lets
 * `<Button className="px-8">` reliably override the button's own padding.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
