import type { Line } from './lines.js';
export const JEJU_LINES: Record<string, Line[]>;
export function line(ko: string): { ko: string; kana: string; ja: string };
export function jejuTexts(): string[];
