import type { Track } from './types.js';


// Placeholder: in real life, fetch live offers across retailers.
export async function computeEffectivePrice(track: Track): Promise<{ price: number; url: string }> {
    const price = track.product.price ?? Number.MAX_SAFE_INTEGER;
    return { price, url: track.product.url };
}