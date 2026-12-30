// Carrousel de projets de l'accueil.
// Clic sur une carte latérale : elle passe au centre.
// Clic sur la carte centrale : elle s'agrandit par-dessus la page.

const DUREE_ROTATION = 680; // un peu plus que la transition CSS (0,65 s)
const SEUIL_BALAYAGE = 40;  // en pixels

export function initCarrousel() {
    const piste = document.querySelector('.carousel-track');
    if (!piste) return;

    const cartes = Array.from(piste.querySelectorAll('.carte-projet'));
    const points = Array.from(document.querySelectorAll('.carousel-dot'));
    const total = cartes.length;
    if (total === 0) return;

    const agrandissement = creerAgrandissement();
    let actuelle = Math.max(0, cartes.findIndex(carte => carte.dataset.carouselPos === 'active'));
    let enRotation = false;

    function position(index) {
        const ecart = (index - actuelle + total) % total;
        if (ecart === 0) return 'active';
        return ecart === 1 ? 'next' : 'prev';
    }

    function afficher() {
        cartes.forEach((carte, i) => { carte.dataset.carouselPos = position(i); });
        points.forEach((point, i) => {
            point.classList.toggle('active', i === actuelle);
            point.setAttribute('aria-pressed', String(i === actuelle));
        });
    }

    function allerA(index) {
        if (enRotation || index === actuelle) return;
        enRotation = true;
        actuelle = index;
        afficher();
        setTimeout(() => { enRotation = false; }, DUREE_ROTATION);
    }

    cartes.forEach((carte, i) => {
        carte.addEventListener('click', evenement => {
            if (agrandissement.estOuverte(carte)) {
                // Les boutons du jeu ne doivent pas refermer la carte.
                const dansLeJeu = evenement.target.closest('#snake-game');
                if (!dansLeJeu) agrandissement.fermer();
            } else if (carte.dataset.carouselPos === 'active') {
                // detail vaut 0 quand le clic vient du clavier.
                agrandissement.ouvrir(carte, evenement.detail === 0);
            } else {
                allerA(i);
            }
        });
    });

    points.forEach((point, i) => point.addEventListener('click', () => allerA(i)));

    // Balayage tactile : gauche = suivante, droite = précédente.
    let departX = 0;
    piste.addEventListener('touchstart', e => { departX = e.touches[0].clientX; }, { passive: true });
    piste.addEventListener('touchend', e => {
        const ecart = e.changedTouches[0].clientX - departX;
        if (Math.abs(ecart) > SEUIL_BALAYAGE) {
            allerA((actuelle + (ecart < 0 ? 1 : -1) + total) % total);
        }
    }, { passive: true });

    afficher();
}

// Carte agrandie : une seule à la fois, sur un fond sombre.
function creerAgrandissement() {
    // Le reste de la page est désactivé (clavier et lecteurs d'écran) pendant l'affichage.
    const arrierePlan = document.querySelectorAll('.contenu, .nav-droite');
    const fond = document.createElement('div');
    fond.className = 'carte-backdrop';
    document.body.append(fond);

    let carteOuverte = null;
    let ouverteAuClavier = false;
    let repere = null; // marque la place de la carte dans le carrousel

    const bouton = carte => carte.querySelector('.carte-bouton');

    function ouvrir(carte, auClavier) {
        if (carteOuverte) return;
        carteOuverte = carte;
        ouverteAuClavier = auClavier;

        // La carte est déplacée dans <body> pour sortir de la perspective 3D.
        repere = document.createComment('place de la carte');
        carte.before(repere);
        document.body.append(carte);
        carte.classList.add('expanded');
        carte.setAttribute('role', 'dialog');
        carte.setAttribute('aria-modal', 'true');
        bouton(carte).setAttribute('aria-expanded', 'true');
        arrierePlan.forEach(element => { element.inert = true; });
        carte.tabIndex = -1;
        carte.focus({ preventScroll: true });

        fond.classList.add('open');
        requestAnimationFrame(() => requestAnimationFrame(() => fond.classList.add('visible')));
        document.addEventListener('keydown', fermerAvecEchap);
    }

    function fermer() {
        if (!carteOuverte) return;
        const carte = carteOuverte;
        carteOuverte = null;

        carte.classList.remove('expanded');
        carte.removeAttribute('role');
        carte.removeAttribute('aria-modal');
        carte.removeAttribute('tabindex');
        bouton(carte).setAttribute('aria-expanded', 'false');
        arrierePlan.forEach(element => { element.inert = false; });
        repere.replaceWith(carte);
        repere = null;
        // À la souris, rendre le focus afficherait un contour inutile.
        if (ouverteAuClavier) bouton(carte).focus({ preventScroll: true });

        fond.classList.remove('visible');
        document.removeEventListener('keydown', fermerAvecEchap);
    }

    function fermerAvecEchap(evenement) {
        if (evenement.key === 'Escape') fermer();
    }

    fond.addEventListener('click', fermer);
    fond.addEventListener('transitionend', () => {
        if (!carteOuverte) fond.classList.remove('open');
    });

    return { ouvrir, fermer, estOuverte: carte => carte === carteOuverte };
}
