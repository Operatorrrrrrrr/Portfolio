// Crée une carte par projet et prévient quand l'une d'elles est ouverte.

import { creer } from './dom.js';
import { animationsReduites } from './mouvement.js';

function creerCarte(projet) {
    const carte = creer('article', 'carte-projet');
    const titre = creer('h2', 'carte-titre');
    const bouton = creer('button', 'carte-bouton', projet.titre);
    const technologies = creer('div', 'tags');

    bouton.type = 'button';
    bouton.setAttribute('aria-haspopup', 'dialog');
    titre.append(bouton);
    // L'espace entre les étiquettes les sépare aussi pour les lecteurs d'écran.
    projet.technologies.forEach(nom => technologies.append(creer('span', '', nom), ' '));
    carte.append(creer('div', 'badge', projet.categorie), titre, creer('p', '', projet.resume), technologies);
    return carte;
}

// Les cartes apparaissent l'une après l'autre.
function animerArrivee(carte, index) {
    if (animationsReduites()) return;
    carte.style.opacity = '0';
    carte.style.transform = 'translateY(20px)';
    carte.style.transition = 'all 0.5s ease-out';
    setTimeout(() => {
        carte.style.opacity = '1';
        carte.style.transform = 'translateY(0)';
    }, 100 * index);
}

export function afficherCartes(grille, projets, ouvrirProjet) {
    projets.forEach((projet, index) => {
        const carte = creerCarte(projet);
        carte.addEventListener('click', () => ouvrirProjet(projet));
        animerArrivee(carte, index);
        grille.append(carte);
    });
}
