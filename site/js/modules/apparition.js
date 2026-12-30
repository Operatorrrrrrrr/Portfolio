// Ajoute la classe "visible" aux éléments quand leur section entre dans l'écran.

function basculerSelonVisibilite(section, element, options) {
    if (!section || !element) return;

    new IntersectionObserver(entrees => {
        entrees.forEach(entree => element.classList.toggle('visible', entree.isIntersecting));
    }, options).observe(section);
}

export function initApparitions() {
    // Textes : ils apparaissent en glissant vers le haut.
    document.querySelectorAll('.reveal').forEach(bloc => {
        basculerSelonVisibilite(bloc, bloc, { threshold: 0.2, rootMargin: '-200px 0px -200px 0px' });
    });

    // Boutons flottants : chacun suit la visibilité de sa section.
    const apropos = document.getElementById('apropos');
    const projets = document.getElementById('projets');
    const bouton = selecteur => document.querySelector(selecteur);

    basculerSelonVisibilite(projets, bouton('.btn-projets'),     { threshold: 0.6, rootMargin: '-10% 0px -10% 0px' });
    basculerSelonVisibilite(apropos, bouton('.btn-apropos'),     { threshold: 0.3, rootMargin: '-20% 0px -15% 0px' });
    basculerSelonVisibilite(apropos, bouton('.btn-telecharger'), { threshold: 0.3, rootMargin: '-10% 0px -10% 0px' });
}
