// Efface le texte d'un élément puis le retape lettre par lettre.

import { animationsReduites } from './mouvement.js';

export function machineAEcrire(element, delai = 50) {
    if (!element || animationsReduites()) return;

    const texte = element.textContent;
    let index = 0;
    element.textContent = '';

    function taper() {
        if (index >= texte.length) return;
        element.textContent += texte.charAt(index);
        index++;
        setTimeout(taper, delai);
    }

    taper();
}
