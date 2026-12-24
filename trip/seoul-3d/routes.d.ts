export interface RouteStep { now: string; how: string; exits?: [string, string, string][] }
export const ROUTES: Record<string, { goal: string; goalJa: string; lines: [number, string[]][]; steps: RouteStep[] }>;
export function routeMapHTML(id: string, i: number, ko?: boolean): string;
export function stationsOf(id: string): Set<string>;
export function stationJa(name: string): string | undefined;
