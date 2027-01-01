// Thème : suit le réglage de l'appareil, sauf si le visiteur choisit
const root = document.documentElement;
document.getElementById('theme').addEventListener('click', () => {
    const current = root.dataset.theme
        || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    root.dataset.theme = current === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('mz-theme', root.dataset.theme); } catch (e) { /* stockage bloqué */ }
});

// Menu mobile
const menu = document.getElementById('menu');
const burger = document.getElementById('burger');
function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', (e) => { if (!e.target.closest('.nav')) setMenu(false); });
document.getElementById('langue').addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); }
});

// Menu : la pastille suit le lien survolé, puis revient à la section affichée
const barre = document.querySelector('.nav');
let vise = null;
function placerTrait() {
    const lien = vise || menu.querySelector('[aria-current]');
    if (lien) barre.style.setProperty('--x', lien.offsetLeft + 'px');
    barre.style.setProperty('--w', lien ? lien.offsetWidth : 0);
}
for (const [evenement, actif] of [['pointerover', true], ['focusin', true], ['pointerleave', false], ['focusout', false]]) {
    menu.addEventListener(evenement, (e) => { vise = actif ? e.target.closest('a') : null; placerTrait(); });
}
addEventListener('resize', placerTrait);
document.addEventListener('langue', placerTrait);
document.fonts.ready.then(placerTrait);
const ombre = () => barre.classList.toggle('defile', scrollY > 8);
addEventListener('scroll', ombre, { passive: true });
ombre();

// Menu : signale la section affichée (la dernière quand on est en bas de page)
const liens = [...menu.querySelectorAll('a[href^="#"]')];
if (liens.length) {
    const sections = liens.map((l) => document.querySelector(l.hash));
    const signaler = () => {
        const enBas = innerHeight + scrollY >= root.scrollHeight - 4;
        const i = enBas ? liens.length - 1 : sections.findLastIndex((s) => s.getBoundingClientRect().top <= innerHeight * .4);
        liens.forEach((l, n) => (n === i ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
        placerTrait();
    };
    addEventListener('scroll', signaler, { passive: true });
    addEventListener('resize', signaler);
    signaler();
}

// Apparition au défilement : seuls les éléments situés sous l'écran attendent leur tour
if ('IntersectionObserver' in window) {
    const observateur = new IntersectionObserver((entrees) => {
        entrees.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
            target.style.transitionDelay = Math.min(i, 5) * 60 + 'ms';
            target.classList.remove('attente');
            observateur.unobserve(target);
        });
    }, { rootMargin: '0px 0px -40px' });
    for (const el of document.querySelectorAll('.band .ligne, .certs li, .contact li, .sujets li')) {
        if (el.getBoundingClientRect().top < innerHeight) continue;
        el.classList.add('revele', 'attente');
        observateur.observe(el);
    }
}

// E-mail et WhatsApp : l'adresse codée dans data-lien n'est rétablie qu'au moment du clic
for (const a of document.querySelectorAll('a[data-lien]')) {
    a.addEventListener('click', () => {
        a.href = atob(a.dataset.lien);
        setTimeout(() => a.setAttribute('href', '#contact'));
    });
}
