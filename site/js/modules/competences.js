// Crée un bloc par domaine de compétences.

import { creer } from './dom.js';

export function afficherCompetences(grille, domaines) {
    domaines.forEach(({ domaine, origine, liste }) => {
        const bloc = creer('article', 'bloc-competences');
        const noms = creer('ul', 'liste-competences');

        liste.forEach(nom => noms.append(creer('li', '', nom)));
        bloc.append(creer('h3', '', domaine));
        if (origine) bloc.append(creer('p', '', origine));
        bloc.append(noms);
        grille.append(bloc);
    });
}
