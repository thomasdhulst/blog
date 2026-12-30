import { base } from '../data/base';
const root = document.documentElement;
const moving = () => root.dataset.motion === 'on';
// Les lignes ne sont masquées avant leur apparition que si ce script tourne.
root.classList.add('anim');

function syncSwitch() {
  document.getElementById('theme')?.setAttribute('aria-checked', String(root.dataset.theme === 'nuit'));
}

// Le ciel de l'autre moment se répand depuis l'interrupteur.
document.addEventListener('click', (e) => {
  const button = (e.target as Element).closest('#theme');
  if (!button) return;
  const flip = () => {
    root.dataset.theme = root.dataset.theme === 'nuit' ? 'jour' : 'nuit';
    root.classList.remove('intro'); // l'ouverture ne se rejoue pas
    // revenu au réglage du système, on le suit de nouveau
    const system = matchMedia('(prefers-color-scheme: dark)').matches ? 'nuit' : 'jour';
    try {
      if (root.dataset.theme === system) localStorage.removeItem('theme');
      else localStorage.setItem('theme', root.dataset.theme);
    } catch { /* stockage bloqué : le choix vaut pour la page */ }
    syncSwitch();
  };
  if (!moving() || !document.startViewTransition) return flip();
  const box = button.getBoundingClientRect();
  root.style.setProperty('--from-x', `${box.x + box.width / 2}px`);
  root.style.setProperty('--from-y', `${box.y + box.height / 2}px`);
  root.classList.add('theme-switch');
  document.startViewTransition(flip).finished.finally(() => root.classList.remove('theme-switch'));
});

// « Retour aux articles » revient à la position quittée quand on venait de l'accueil.
let from = '';
let returning = false;
document.addEventListener('click', (e) => {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const back = (e.target as Element).closest('a[data-back]');
  if (back) returning = true;
  // après une ancre, « précédent » resterait sur l'article : on suit alors le lien
  if (from === `${base}/` && back && !location.hash) {
    e.preventDefault();
    history.back();
  }
}, true);

document.addEventListener('astro:before-swap', (e) => {
  from = e.from.pathname;
  returning ||= e.navigationType === 'traverse';
  e.newDocument.documentElement.classList.add('anim');
  // Au retour d'un article, les lignes sont déjà visibles.
  if (from.startsWith(`${base}/articles/`)) {
    e.newDocument.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }
});

// Le fond suit le défilement, et le repère de lecture avance sur l'horizon.
const scrolled = () => {
  const article = document.querySelector<HTMLElement>('article:not(.row)');
  const max = article ? article.offsetHeight - innerHeight : 0;
  root.style.setProperty('--read', String(max > 0 ? Math.min(Math.max((scrollY - article!.offsetTop) / max, 0), 1) : 0));
  if (moving()) root.style.setProperty('--scroll', String(Math.round(scrollY)));
  const current = document.querySelector('.jump b');
  if (current) current.textContent = [...document.querySelectorAll('.sheet > h2')].filter((h) => h.getBoundingClientRect().top < 100).pop()?.textContent ?? 'Sommaire';
};
addEventListener('scroll', scrolled, { passive: true });
addEventListener('resize', scrolled);

// Le sommaire de la barre se referme après un choix, un clic ailleurs ou Échap.
const closeJump = () => document.querySelector('.jump[open]')?.removeAttribute('open');
document.addEventListener('click', (e) => {
  const target = e.target as Element;
  if (!target.closest('.jump') || target.closest('.jump a')) closeJump();
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !document.querySelector('.jump[open]')) return;
  document.querySelector<HTMLElement>('.jump summary')?.focus();
  closeJump();
});

// Agrandir : l'image à sa taille réelle, qu'on fait défiler, sans quitter la page.
function view(img: HTMLImageElement) {
  const dialog = document.createElement('dialog');
  dialog.className = 'viewer';
  dialog.ariaLabel = img.alt;
  dialog.innerHTML = '<form method="dialog"><button>Fermer</button></form><div tabindex="0"></div>';
  const big = new Image();
  // la taille réelle n'est connue qu'une fois l'image chargée
  big.onload = () => (big.style.width = `${big.naturalWidth}px`);
  big.src = img.currentSrc || img.src;
  big.alt = img.alt;
  dialog.lastElementChild!.append(big);
  dialog.addEventListener('close', () => dialog.remove());
  img.closest('.sheet')!.append(dialog);
  dialog.showModal();
}

const wrap = (el: Element, className: string) => {
  const box = document.createElement('div');
  box.className = className;
  el.before(box);
  box.append(el);
  return box;
};

function enhanceProse() {
  // « À essayer » passe avant les sources, quand l'article en a
  const box = document.querySelector('.try-box');
  const sources = [...document.querySelectorAll('.sheet > :is(h2, p)')].find((el) => /^(Sources|Pour aller plus loin sur le sujet)/.test(el.textContent ?? ''));
  if (box && sources) sources.before(box);
  // un paragraphe réduit à 💡 ou ⚠️ ouvre un encadré avec le paragraphe suivant
  document.querySelectorAll('.sheet > p').forEach((p) => {
    const icon = p.textContent?.trim();
    if (icon !== '💡' && icon !== '⚠️') return;
    const next = p.nextElementSibling;
    const box = wrap(p, icon === '💡' ? 'note' : 'note warn');
    if (next) box.append(next);
  });
  document.querySelectorAll('.prose pre').forEach((pre) => {
    const box = wrap(pre, 'code');
    const button = document.createElement('button');
    const status = document.createElement('span');
    button.type = 'button';
    button.textContent = 'Copier';
    status.role = 'status';
    status.className = 'visually-hidden';
    let timer: ReturnType<typeof setTimeout>;
    button.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(pre.textContent ?? '');
        status.textContent = button.textContent = 'Copié';
        timer = setTimeout(() => { button.textContent = 'Copier'; status.textContent = ''; }, 2500);
      } catch {
        // le message reste, le code est sélectionné pour une copie à la main
        getSelection()?.selectAllChildren(pre);
        status.textContent = button.textContent = 'Sélectionné : copiez à la main';
        timer = setTimeout(() => { button.textContent = 'Copier'; status.textContent = ''; }, 5000);
      }
    });
    box.prepend(button, status);
  });
  // les schémas sont petits sur téléphone : un lien mène à l'image en taille réelle
  document.querySelectorAll<HTMLImageElement>('.prose img').forEach((img) => {
    if (img.closest('a')) return;
    const link = document.createElement('a');
    link.className = 'zoom';
    link.href = img.getAttribute('src')!;
    link.dataset.astroReload = '';
    link.setAttribute('aria-label', `Agrandir l’image : ${img.alt}`);
    img.before(link);
    link.append(img);
    if (img.closest('.sheet')) link.addEventListener('click', (e) => { e.preventDefault(); view(img); });
  });
  document.querySelectorAll('.prose table').forEach((table) => {
    const box = wrap(table, 'scroll');
    box.tabIndex = 0;
    box.role = 'region';
    box.ariaLabel = 'Tableau';
  });
}

document.addEventListener('astro:page-load', () => {
  syncSwitch();
  scrolled();
  enhanceProse();
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      seen.unobserve(entry.target);
    }
  }, { threshold: 0.05 });
  document.querySelectorAll('.reveal').forEach((el) => seen.observe(el));
  // Au retour d'un article, le focus revient sur son titre, une fois le filtre rétabli.
  if (returning && from.startsWith(`${base}/articles/`) && location.pathname === `${base}/`) {
    const id = from.slice(base.length).split('/')[2];
    requestAnimationFrame(() => {
      const link = document.querySelector<HTMLElement>(`#a-${CSS.escape(id)} h3 a`);
      link?.focus({ preventScroll: true });
      link?.closest('li')?.scrollIntoView({ block: 'nearest' });
    });
  }
  returning = false;
});
