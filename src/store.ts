import type { Track } from './types.js';


const tracks = new Map<string, Track>();


export const Store = {
    add(track: Track) { tracks.set(track.id, track); },
    all() { return Array.from(tracks.values()); },
    byId(id: string) { return tracks.get(id) || null; },
    byUrl(url: string) { return Array.from(tracks.values()).filter(t => t.product.url === url); }
};