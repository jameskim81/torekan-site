export interface Place { ko: string; ja: string; trip: string }
export interface Shot { id: number | string; at: string; level: string; ko: string; ja: string; title: string; trip: string; w: number; h: number; blob: Blob }
export const PLACES: Record<string, Place>;
export const LIMIT: number;
export function placeOf(id: string): Place;
export function listShots(): Promise<Shot[]>;
export function addShot(blob: Blob, meta: { level: string; ko?: string; ja?: string; title?: string; w?: number; h?: number; at?: string }): Promise<'kept' | 'full' | 'memory'>;
export function removeShot(id: Shot['id']): Promise<void>;
export function dayText(at: string): string;
export function framed(shot: Shot): Promise<Blob>;
export function shareShot(shot: Shot): Promise<'shared' | 'saved' | 'closed'>;
