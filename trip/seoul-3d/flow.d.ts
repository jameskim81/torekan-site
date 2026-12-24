export const SCENE_PHOTOS: Record<string, string>;
export const SOON_PHOTOS: Record<string, string>;
export const LIGHT: Record<string, string>;
export const SURFACES: Record<string, { of: string; size: number }>;
export const SCENE_LOOK: Record<string, Record<string, string>>;
export function surfaceFiles(kind: string, scene: string | null, fine: boolean): string[];
export const TIERS: string[];
export function lightFile(key: string, env: { night?: number; type?: string }): string;
export interface Auto { tier: string; cap: string; at: number }
export function startTier(saved: unknown, mobile: boolean, now: number): Auto;
export function nextTier(auto: Auto, fps: number, now: number): Auto;
export function photoShelf(o: { load: (kind: string) => Promise<unknown>; light: (file: string) => Promise<unknown>; into: Record<string, unknown>; file?: (kind: string, scene: string) => string; arrived?: (file: string) => void }): {
  scene(id: string, light?: string, ms?: number): Promise<void>;
  soon(id: string): Promise<void>;
  rest(): Promise<void>;
  watch(kind: string, use: (maps: unknown) => void): void;
};
