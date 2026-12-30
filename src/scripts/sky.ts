import { base } from '../data/base';
// La carte du ciel flotte un instant, suit le défilement, s'écarte à la souris et se laisse tirer.
const root = document.documentElement;
const moving = () => root.dataset.motion === 'on';
const clamp = (v: number, max: number) => Math.min(Math.max(v, 0), max);
let stop: AbortController | undefined;

function start(sky: HTMLElement, signal: AbortSignal) {
  const nodes = [...sky.querySelectorAll<HTMLElement>('.node')].map((el, i) => ({
    el, id: el.dataset.node!, x: 0, y: 0, ox: 0, oy: 0, depth: 0.35 + ((i * 37) % 60) / 100, phase: i * 2.1,
  }));
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const lines = [...sky.querySelectorAll('line')];
  let pointer: { x: number; y: number } | undefined;
  let drag: { node: (typeof nodes)[number]; x: number; y: number; moved: boolean } | undefined;
  let visible = true;
  const born = performance.now();

  const frame = (time: number) => {
    if (signal.aborted) return;
    requestAnimationFrame(frame);
    if (!visible) return;
    const box = sky.getBoundingClientRect();
    // rangée dans son coin ou en bandeau, la carte ne bouge plus
    const docked = sky.classList.contains('docked');
    const scrolled = Math.min(scrollY, 700);
    // le flottement s'éteint en cinq secondes (WCAG 2.2.2)
    const float = 7 * Math.max(0, 1 - (time - born) / 5000);
    for (const n of nodes) {
      const bx = (parseFloat(n.el.style.getPropertyValue('--x')) / 100) * box.width;
      const by = (parseFloat(n.el.style.getPropertyValue('--y')) / 100) * box.height;
      let dx = 0;
      let dy = 0;
      if (docked) {
        n.ox = n.oy = 0;
      } else if (moving()) {
        dx = Math.sin(time / 1700 + n.phase) * float;
        dy = Math.cos(time / 2100 + n.phase) * float + scrolled * (n.depth - 0.65) * 0.35;
        dx += Math.sin(scrolled / 160 + n.phase) * scrolled * 0.035;
        if (pointer && !drag) {
          const px = pointer.x - box.left - bx;
          const py = pointer.y - box.top - by;
          const pull = Math.max(0, 1 - Math.hypot(px, py) / 160) * 0.22;
          dx += px * pull;
          dy += py * pull;
        }
        if (drag?.node !== n) { n.ox *= 0.9; n.oy *= 0.9; }
      }
      // un astre tiré reste dans la carte
      if (drag?.node === n) {
        n.ox = clamp(bx + n.ox, box.width) - bx;
        n.oy = clamp(by + n.oy, box.height) - by;
      }
      dx += n.ox;
      dy += n.oy;
      n.el.style.translate = `${dx}px ${dy}px`;
      n.x = bx + dx;
      n.y = by + dy;
    }
    for (const line of lines) {
      const a = byId.get(line.dataset.a!)!;
      const b = byId.get(line.dataset.b!)!;
      line.setAttribute('x1', String(a.x));
      line.setAttribute('y1', String(a.y));
      line.setAttribute('x2', String(b.x));
      line.setAttribute('y2', String(b.y));
    }
  };
  requestAnimationFrame(frame);
  new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '100px' }).observe(sky);

  addEventListener('pointermove', (e) => {
    pointer = e.pointerType === 'mouse' ? { x: e.clientX, y: e.clientY } : undefined;
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    drag.node.ox += dx;
    drag.node.oy += dy;
    drag.x = e.clientX;
    drag.y = e.clientY;
  }, { signal });
  let dragged = false;
  sky.addEventListener('pointerdown', (e) => {
    const el = (e.target as Element).closest<HTMLElement>('.node');
    if (el && !sky.classList.contains('docked')) drag = { node: byId.get(el.dataset.node!)!, x: e.clientX, y: e.clientY, moved: false };
  }, { signal });
  const release = () => {
    dragged = !!drag?.moved;
    if (drag?.moved) {
      drag.node.el.querySelector<HTMLElement>('a, button')?.blur();
      if (!moving()) drag.node.ox = drag.node.oy = 0;
    }
    drag = undefined;
    setTimeout(() => (dragged = false));
  };
  addEventListener('pointerup', release, { signal });
  addEventListener('pointercancel', release, { signal });
  // Un glissement ne doit pas compter comme un clic.
  sky.addEventListener('click', (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, { capture: true, signal });
  sky.addEventListener('dragstart', (e) => e.preventDefault(), { signal });
}

// Allume des notions et les liens qui les touchent.
function light(ids: string[]) {
  document.querySelectorAll<HTMLElement>('.node').forEach((n) => n.classList.toggle('lit', ids.includes(n.dataset.node!)));
  document.querySelectorAll<SVGLineElement>('.wires line').forEach((l) =>
    l.classList.toggle('lit', ids.includes(l.dataset.a!) || ids.includes(l.dataset.b!)));
}

const nodeOf = (notion: string) => document.querySelector<HTMLElement>(`.node[data-node="${CSS.escape(notion)}"] button`);

function filter(notion: string, announce: boolean) {
  let shown = 0;
  document.querySelectorAll<HTMLElement>('[data-notions]').forEach((row) => {
    row.hidden = !!notion && !row.dataset.notions!.split(' ').includes(notion);
    if (!row.hidden) { shown++; row.classList.add('in'); }
  });
  document.querySelectorAll<HTMLElement>('.node').forEach((n) =>
    n.querySelector('button')?.setAttribute('aria-pressed', String(n.dataset.node === notion)));
  const status = document.querySelector('[data-status]');
  if (status) status.textContent = notion ? `${shown} article${shown > 1 ? 's' : ''} avec «\u00a0${notion}\u00a0»` : announce ? 'Tous les articles' : '';
  const reset = document.querySelector<HTMLElement>('[data-reset]');
  if (reset) reset.hidden = !notion;
  const all = document.querySelector(`.topics a[href="${base}/"]`);
  if (notion) all?.removeAttribute('aria-current');
  else all?.setAttribute('aria-current', 'page');
  // le filtre reste dans l'adresse : on le retrouve au retour d'un article
  const url = new URL(location.href);
  if (notion) url.searchParams.set('notion', notion);
  else url.searchParams.delete('notion');
  history.replaceState(history.state, '', url);
}

document.addEventListener('astro:page-load', () => {
  stop?.abort();
  stop = new AbortController();
  const { signal } = stop;
  const skies = document.querySelectorAll<HTMLElement>('[data-sky]');
  skies.forEach((sky) => start(sky, signal));
  document.querySelectorAll<HTMLButtonElement>('.node button').forEach((b) => (b.disabled = false));

  let selected = '';
  const select = (notion: string, announce = true) => { selected = notion; filter(notion, announce); light(notion ? [notion] : []); };
  const rest = () => light(selected ? [selected] : []);
  document.querySelectorAll<HTMLElement>('.node, [data-notions]').forEach((el) => {
    const ids = el.dataset.node ? [el.dataset.node] : el.dataset.notions!.split(' ');
    el.addEventListener('pointerenter', () => light(ids), { signal });
    el.addEventListener('focusin', () => light(ids), { signal });
    el.addEventListener('pointerleave', rest, { signal });
    el.addEventListener('focusout', rest, { signal });
  });
  skies.forEach((sky) => sky.addEventListener('click', (e) => {
    const button = (e.target as Element).closest('button');
    if (!button) return;
    const notion = button.closest<HTMLElement>('.node')!.dataset.node!;
    const docked = sky.classList.contains('docked');
    select(selected === notion ? '' : notion);
    // depuis la carte rangée, on va voir le résultat
    if (docked) document.querySelector('.found')?.scrollIntoView({ behavior: moving() ? 'smooth' : 'auto' });
  }, { signal }));
  document.querySelector('[data-reset]')?.addEventListener('click', () => {
    const previous = selected;
    select('');
    nodeOf(previous)?.focus({ preventScroll: true });
  }, { signal });

  // Sortie de l'écran, la carte se range en petit et allume l'article lu.
  const holder = document.querySelector('[data-holder]');
  const map = holder?.querySelector<HTMLElement>('[data-sky]');
  if (holder && map) {
    const dock = (docked: boolean) => {
      map.classList.toggle('docked', docked);
      root.classList.toggle('sky-docked', docked);
      if (!docked) rest();
      // en bandeau, la notion choisie reste visible
      const chosen = map.querySelector<HTMLElement>('.node:has([aria-pressed=true])');
      const list = map.querySelector('ul')!;
      if (docked && chosen) list.scrollLeft = chosen.offsetLeft - (list.clientWidth - chosen.offsetWidth) / 2;
    };
    const away = new IntersectionObserver(([e]) => dock(!e.isIntersecting && e.boundingClientRect.top < 0));
    away.observe(holder);
    const reading = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting && map.classList.contains('docked') && !selected) light((e.target as HTMLElement).dataset.notions!.split(' '));
      }
    }, { rootMargin: '-45% 0px -45% 0px' });
    document.querySelectorAll('[data-notions]').forEach((row) => reading.observe(row));
    signal.addEventListener('abort', () => { away.disconnect(); reading.disconnect(); root.classList.remove('sky-docked'); });
  }

  const asked = new URLSearchParams(location.search).get('notion');
  if (asked && document.querySelector('[data-status]') && nodeOf(asked)) select(asked, false);
});
document.addEventListener('astro:before-swap', () => stop?.abort());
