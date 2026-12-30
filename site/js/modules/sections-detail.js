// Ouvre et ferme les sections de détail.
// Un bouton data-toggle="id-de-la-section" suffit pour en ajouter une ;
// la section indique où revenir avec data-parent="id-de-la-section-parente".

import { defilerVers } from './mouvement.js';

const boutonOuvrir = id => document.querySelector(`[data-toggle="${id}"][aria-expanded]`);

function ouvrir(section) {
    const bouton = boutonOuvrir(section.id);

    section.hidden = false;
    section.classList.remove('hidden');
    if (bouton) {
        bouton.setAttribute('aria-expanded', 'true');
        bouton.style.visibility = 'hidden';
    }
    section.focus({ preventScroll: true });

    setTimeout(() => defilerVers(section), 250);
}

function fermer(section) {
    const bouton = boutonOuvrir(section.id);
    const parent = document.getElementById(section.dataset.parent);

    section.classList.add('hidden');
    if (bouton) {
        bouton.setAttribute('aria-expanded', 'false');
        bouton.style.visibility = 'visible';
        bouton.focus({ preventScroll: true });
    }

    // Laisse l'animation de fermeture se terminer.
    setTimeout(() => {
        section.hidden = true;
        if (parent) defilerVers(parent);
    }, 400);
}

export function initSectionsDetail() {
    document.querySelectorAll('[data-toggle]').forEach(bouton => {
        const section = document.getElementById(bouton.dataset.toggle);
        if (!section) return;

        bouton.addEventListener('click', () => {
            const fermee = section.hidden || section.classList.contains('hidden');
            if (fermee) ouvrir(section);
            else fermer(section);
        });
    });
}
