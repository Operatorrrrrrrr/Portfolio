// Fenêtre de détail d'un projet. <dialog> gère le focus et la touche Échap.

import { creer, estLienSur } from './dom.js';

const DOSSIER_IMAGES = '../images/';

function creerContenu(projet) {
    const titre = creer('h2', 'modal-detail-title', projet.titre);
    const cadre = creer('div', 'img-container');
    const image = creer('img', 'img-modal');
    const liens = creer('div', 'btn-group');

    titre.id = 'modal-titre';
    image.src = DOSSIER_IMAGES + projet.image;
    image.alt = projet.imageAlt;
    image.width = 1024;
    image.height = 775;
    cadre.append(image);

    projet.liens.filter(lien => estLienSur(lien.url)).forEach(lien => {
        const element = creer('a', 'btn-action', lien.texte);
        element.href = lien.url;
        liens.append(element);
    });

    return [titre, cadre, creer('p', 'modal-detail-full-text', projet.details), liens];
}

export function creerFenetre(fenetre, pluie) {
    const corps = fenetre.querySelector('#modal-body');

    fenetre.querySelector('.close-modal').addEventListener('click', () => fenetre.close());
    // Un clic sur la fenêtre elle-même est un clic à côté de son contenu.
    fenetre.addEventListener('click', evenement => {
        if (evenement.target === fenetre) fenetre.close();
    });
    fenetre.addEventListener('close', () => {
        document.body.style.overflow = '';
        pluie.arreter();
    });

    return function ouvrir(projet) {
        corps.replaceChildren(...creerContenu(projet));
        document.body.style.overflow = 'hidden';
        fenetre.showModal();
        fenetre.scrollTop = 0;
        pluie.demarrer();
    };
}
