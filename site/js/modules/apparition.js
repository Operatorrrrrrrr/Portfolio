// Ajoute la classe "visible" aux éléments quand leur section entre dans l'écran.

function basculerSelonVisibilite(section, element, options) {
    if (!section || !element) return null;

    const observateur = new IntersectionObserver(entrees => {
        entrees.forEach(entree => element.classList.toggle('visible', entree.isIntersecting));
    }, options);
    observateur.observe(section);
    return observateur;
}

// Textes : ils apparaissent dès que 15 % du bloc est à l'écran et ne s'effacent
// qu'une fois sortis de l'écran. Deux seuils différents évitent le clignotement
// quand on s'arrête à la limite. La douceur se règle dans css/accueil/sections.css.
function initTextes() {
    const observateur = new IntersectionObserver(entrees => {
        entrees.forEach(({ target, isIntersecting, intersectionRatio }) => {
            if (!isIntersecting) target.classList.remove('visible');
            else if (intersectionRatio >= 0.15) target.classList.add('visible');
        });
    }, { threshold: [0, 0.15] });

    document.querySelectorAll('.reveal').forEach(bloc => observateur.observe(bloc));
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
