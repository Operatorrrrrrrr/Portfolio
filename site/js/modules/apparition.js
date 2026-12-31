// Ajoute la classe "visible" aux éléments quand leur section entre dans l'écran.

function basculerSelonVisibilite(section, element, options) {
    if (!section || !element) return null;

    const observateur = new IntersectionObserver(entrees => {
        entrees.forEach(entree => element.classList.toggle('visible', entree.isIntersecting));
    }, options);
    observateur.observe(section);
    return observateur;
}

// Textes : ils apparaissent en glissant vers le haut, au centre de l'écran.
// Réglage d'origine (200 px), à garder : c'est lui qui donne le rythme du défilement.
// Seule exception, un écran très court (téléphone à l'horizontale) : 200 px en haut
// et en bas le couvriraient presque et des textes ne s'afficheraient jamais.
function initTextes() {
    const ecranTresCourt = window.matchMedia('(max-height: 500px), (max-height: 610px) and (orientation: landscape)');
    let observateurs = [];

    function observer() {
        const marge = ecranTresCourt.matches ? '-15%' : '-200px';
        observateurs.forEach(observateur => observateur.disconnect());
        observateurs = Array.from(document.querySelectorAll('.reveal'), bloc =>
            basculerSelonVisibilite(bloc, bloc, { threshold: 0.2, rootMargin: `${marge} 0px ${marge} 0px` }));
    }

    ecranTresCourt.addEventListener('change', observer);
    observer();
}

export function initApparitions() {
    initTextes();

    // Boutons flottants : chacun suit la visibilité de sa section.
    const apropos = document.getElementById('apropos');
    const projets = document.getElementById('projets');
    const bouton = selecteur => document.querySelector(selecteur);

    basculerSelonVisibilite(projets, bouton('.btn-projets'),     { threshold: 0.6, rootMargin: '-10% 0px -10% 0px' });
    basculerSelonVisibilite(apropos, bouton('.btn-apropos'),     { threshold: 0.3, rootMargin: '-20% 0px -15% 0px' });
    basculerSelonVisibilite(apropos, bouton('.btn-telecharger'), { threshold: 0.3, rootMargin: '-10% 0px -10% 0px' });
}
