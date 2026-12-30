// Crée un élément. Le texte passe toujours par textContent, jamais par innerHTML :
// une balise écrite dans les données s'affiche telle quelle au lieu d'être exécutée.
export function creer(balise, classe, texte) {
    const element = document.createElement(balise);
    if (classe) element.className = classe;
    if (texte) element.textContent = texte;
    return element;
}

// N'accepte que les adresses https:// (bloque javascript:, data:, http:...).
export function estLienSur(adresse) {
    try {
        return new URL(adresse).protocol === 'https:';
    } catch {
        return false;
    }
}
