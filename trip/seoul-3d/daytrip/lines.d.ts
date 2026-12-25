export type Line = [ko: string, kana: string, ja: string];
export const DAY_LINES: Record<string, Line[]>;
export const RECORDED: Line[];
export function line(ko: string): { ko: string; kana: string; ja: string };
export function dayTexts(): string[];
