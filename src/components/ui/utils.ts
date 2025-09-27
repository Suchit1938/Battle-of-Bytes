import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge"; // This import is correct, the error message is misleading.

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
