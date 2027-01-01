// Ajoute la classe "visible" aux éléments quand leur section entre dans l'écran.

function basculerSelonVisibilite(section, element, options) {
    if (!section || !element) return null;

    const observateur = new IntersectionObserver(entrees => {
        entrees.forEach(entree => element.classList.toggle('visible', entree.isIntersecting));
    }, options);
    observateur.observe(section);
    return observateur;
}

// Textes : ils apparaissent dès que le bloc entre de 60 px dans l'écran.
// Le mouvement est appliqué au contenu du bloc (voir css/accueil/sections.css), jamais
// au bloc observé : sinon il se déplace, change d'état et le texte clignote.
function initTextes() {
    document.querySelectorAll('.reveal').forEach(bloc =>
        basculerSelonVisibilite(bloc, bloc, { rootMargin: '-60px 0px -60px 0px' }));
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
