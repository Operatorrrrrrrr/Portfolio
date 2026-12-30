// Menu de droite : lien actif et mode compact (icônes) hors de l'accueil.

import { defilerVers } from './mouvement.js';

export function initNavigation() {
    const nav = document.querySelector('.nav-droite');
    if (!nav) return;

    const liens = nav.querySelectorAll('.lien-nav');

    const observateur = new IntersectionObserver(entrees => {
        entrees.filter(entree => entree.isIntersecting).forEach(({ target }) => {
            liens.forEach(lien => {
                const actif = lien.getAttribute('href') === `#${target.id}`;
                lien.classList.toggle('active', actif);
                if (actif) lien.setAttribute('aria-current', 'true');
                else lien.removeAttribute('aria-current');
            });
            nav.classList.toggle('compact', target.id !== 'accueil');
        });
    }, { threshold: 0.5, rootMargin: '-20% 0px -20% 0px' });

    document.querySelectorAll('.section-pleine').forEach(section => observateur.observe(section));

    // La section Projets est centrée dans l'écran plutôt qu'alignée en haut.
    nav.querySelector('a[href="#projets"]')?.addEventListener('click', evenement => {
        evenement.preventDefault();
        defilerVers(document.getElementById('projets'));
    });
}
