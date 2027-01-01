// Crée une section par domaine : ses compétences, puis les réalisations qui les montrent.

import { creer, estLienSur } from './dom.js';

const DOSSIER_IMAGES = '../images/';

function creerListe(classe, noms) {
    const liste = creer('ul', classe);
    liste.append(...noms.map(nom => creer('li', '', nom)));
    return liste;
}

function creerCompetences(groupes) {
    const bloc = creer('div', 'competences');
    groupes.forEach(({ origine, texte, liste }) => {
        const groupe = creer('div', 'groupe-competences');
        if (origine) groupe.append(creer('p', 'origine', origine));
        if (texte) groupe.append(creer('p', 'groupe-texte', texte));
        groupe.append(creerListe('liste-competences', liste));
        bloc.append(groupe);
    });
    return bloc;
}

function creerLiens(liens) {
    const liste = creer('ul', 'liens');
    liens.filter(lien => estLienSur(lien.url)).forEach(lien => {
        const element = creer('li');
        const ancre = creer('a', '', lien.texte);
        ancre.href = lien.url;
        element.append(ancre);
        liste.append(element);
    });
    return liste;
}

function creerRealisation(projet) {
    const article = creer('article', 'realisation');
    const cadre = creer('div', 'cadre');
    const image = creer('img');
    const texte = creer('div', 'realisation-texte');

    image.loading = 'lazy';
    image.width = 1024;
    image.height = 775;
    image.alt = projet.imageAlt;
    image.src = DOSSIER_IMAGES + projet.image;

    texte.append(
        creer('h3', '', projet.titre),
        creerListe('technologies', projet.technologies),
        creer('p', 'resume', projet.resume),
        creer('p', '', projet.details),
    );
    if (projet.liens.length) texte.append(creerLiens(projet.liens));
    cadre.append(image);
    article.append(cadre, texte);
    return article;
}

function creerSection(domaine) {
    const section = creer('section', 'domaine');
    const entete = creer('div', 'domaine-entete');
    const titre = creer('h2', '', domaine.titre);

    section.id = domaine.id;
    titre.id = `titre-${domaine.id}`;
    section.setAttribute('aria-labelledby', titre.id);
    entete.append(titre, creerCompetences(domaine.competences));
    section.append(entete);

    if (domaine.realisations.length) {
        const grille = creer('div', 'realisations');
        grille.append(...domaine.realisations.map(creerRealisation));
        section.append(grille);
    }
    return section;
}

export function afficherDomaines(conteneur, menu, domaines) {
    domaines.forEach(domaine => {
        const element = creer('li');
        const lien = creer('a', '', domaine.titre);
        lien.href = `#${domaine.id}`;
        element.append(lien);
        menu.append(element);
        conteneur.append(creerSection(domaine));
    });
}
