export interface Words { ko: string; kana: string; ja: string }
export type Kind = 'buy' | 'find' | 'give' | 'help';
export interface Food extends Words { id: string }
export type Order = { food: Food; count: number }[];
export interface Item { color: Words & { hex: string }; thing: Words & { id: string } }
export interface Place { id: string; ja: string; ko: string; color: string; area: number[]; start?: number[]; first?: Record<string, unknown> }
export interface Errand { kind: Kind; place: Place; order?: Order; orders?: Order[]; people?: (Words & { who: string })[]; items?: Item[]; target?: number }
export interface Home { days: Record<string, string>; own: Record<string, string>; been: Record<string, string>; trips?: Record<string, string> }
export const FOODS: Food[];
export const COLORS: Item['color'][];
export const THINGS: Item['thing'][];
export const PEOPLE: (Words & { who: string })[];
export const KINDS: Record<Kind, string>;
export const PLACES: Place[];
export const FURNITURE: (Words & { id: string; price: number; needs?: string })[];
export const PER_DAY: number;
export const COINS_PER_STAR: number;
export function dayOf(d: Date): string;
export function rngOf(text: string): () => number;
export function makeErrand(kind: Kind, place: Place, r: () => number): Errand;
export function todaysErrands(day: string): Errand[];
export function orderText(order: Order): Words & { clips: string[] };
export function itemText(item: Item): Words & { clips: string[] };
export function trayRight(tray: Record<string, number>, order: Order): boolean;
export function starsOf(misses: number): number;
export function mergeHome(a: unknown, b: unknown): Home;
export function starsToday(h: Home, day: string): number[];
export function coinsOf(h: Home): number;
export function finishErrand(h: Home, day: string, i: number, stars: number, place: string): { home: Home; coins: number };
export function owns(h: Home, id: string): boolean;
export function whyNot(h: Home, id: string): '' | 'own' | 'needs' | 'coins';
export function buyThing(h: Home, id: string, at: string): Home;
export function errandTexts(): string[];
