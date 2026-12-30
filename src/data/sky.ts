// La carte du ciel : chaque notion garde la même place sur toutes les pages.
import { getCollection } from 'astro:content';

export const STAR = 'M50 2 63 36 99 38 71 61 81 97 50 77 19 97 29 61 1 38 37 36Z';

// places en % (largeur, hauteur) : une nouvelle notion doit recevoir la sienne ici
const PLACES: Record<string, [number, number]> = {
  widget: [50, 8], état: [60, 50], données: [18, 14], test: [78, 24], dart: [22, 66], architecture: [83, 70],
  prompt: [10, 40], agent: [38, 32], revue: [62, 80], contexte: [90, 45], coûts: [40, 82],
};

async function build() {
  const posts = await getCollection('articles');
  const count = new Map<string, number>();
  for (const p of posts) for (const n of p.data.notions) count.set(n, (count.get(n) ?? 0) + 1);
  const nodes = [...count].map(([id, uses]) => {
    if (!PLACES[id]) throw new Error(`Notion « ${id} » sans place sur la carte : ajoutez-la dans src/data/sky.ts`);
    return { id, uses, x: PLACES[id][0], y: PLACES[id][1] };
  });
  // de haut en bas puis de gauche à droite : l'ordre de tabulation suit la carte
  nodes.sort((a, b) => a.y - b.y || a.x - b.x);
  // deux notions d'un même article sont reliées
  const pairs = new Set<string>();
  for (const p of posts) {
    const n = [...p.data.notions].sort();
    n.forEach((a, i) => n.slice(i + 1).forEach((b) => pairs.add(`${a}|${b}`)));
  }
  return { nodes, links: [...pairs].map((k) => k.split('|') as [string, string]) };
}

/** Toute la carte, ou la seule constellation des notions demandées. */
export async function sky(only?: string[]) {
  const { nodes, links } = await build();
  if (!only) return { nodes, links };
  return {
    nodes: nodes.filter((n) => only.includes(n.id)),
    links: links.filter(([a, b]) => only.includes(a) && only.includes(b)),
  };
}

export const minutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 200));
