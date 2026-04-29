import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const isValidVin = (v: string) => {
  if (!v) return true;
  return /^[A-HJ-NPR-Z0-9]{17}$/i.test(v);
};
