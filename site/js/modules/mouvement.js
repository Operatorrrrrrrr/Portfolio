// Préférence « réduire les animations » du système du visiteur.

const preference = window.matchMedia('(prefers-reduced-motion: reduce)');

export const animationsReduites = () => preference.matches;

// Fait défiler la page jusqu'à un élément, sans animation si le visiteur n'en veut pas.
export function defilerVers(element) {
    element.scrollIntoView({
        behavior: animationsReduites() ? 'auto' : 'smooth',
        block: 'center',
    });
}
