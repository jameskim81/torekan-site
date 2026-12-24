export interface Line { ko: string; kana: string; ja: string }
export const SCENE_LINES: Record<string, Line[]>;
export function line(ko: string): Line;
export function weekTexts(): string[];
