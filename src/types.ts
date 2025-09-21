export type ProductExtract = {
    url: string;
    canonicalUrl?: string;
    title: string;
    brand?: string;
    identifiers: Partial<{ gtin: string; upc: string; ean: string; asin: string; mpn: string }>;
    price: number | null;
    currency?: string;
    image?: string;
    seller?: string;
};


export type TrackRequest = {
    product: ProductExtract;
    targetPrice: number;
    autoBuy: boolean;
    allowedRetailers: string[];
    email?: string; // where to notify (for demo)
};


export type Track = TrackRequest & { id: string; createdAt: number };