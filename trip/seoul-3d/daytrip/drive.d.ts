export interface RoadPoint { x: number; z: number; t: number }
export interface Mark { s: number; kind: 'say' | 'limit' | 'run' | 'choose'; say?: string; v?: number; answer?: string; arms?: string[] }
export interface Course { P: RoadPoint[]; marks: Mark[]; stubs: RoadPoint[]; rings: { x: number; z: number }[]; cross: { x: number; z: number }[]; len: number }
export type Piece = Record<string, unknown>;
export function layRoad(pieces: Piece[], start?: [number, number, number]): Course;
export interface Car { s: number; v: number; side: number }
export interface Controls { gas?: boolean; brake?: boolean; steer?: number; limit?: number; hold?: number; bend?: number; auto?: boolean; easy?: boolean }
export function drive(c: Car, dt: number, o: Controls): Car & { edge: string };
