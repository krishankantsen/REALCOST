import { catalog, type Product } from '@realcost/calculation-engine';
const base = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');
export async function searchProducts(q: string, signal?: AbortSignal): Promise<Product[]> { if (!base)
    return catalog.filter(p => `${p.brand} ${p.name} ${p.storage}`.toLowerCase().includes(q.toLowerCase())); const res = await fetch(`${base}/v1/products?q=${encodeURIComponent(q)}`, { signal }); if (!res.ok)
    throw new Error('Catalog service is unavailable.'); return res.json(); }
