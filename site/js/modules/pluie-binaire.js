// Pluie de 0 et de 1 derrière le titre. Elle s'arrête seule après 4,5 secondes
// et reste affichée : une animation sans fin gênerait la lecture.

import { animationsReduites } from './mouvement.js';

const TAILLE = 16;
const DUREE = 4500;
const INTERVALLE = 50;

export function lancerPluieBinaire(canvas) {
    const ctx = canvas.getContext('2d');
    const { width: largeur, height: hauteur } = canvas.getBoundingClientRect();
    const densite = Math.min(window.devicePixelRatio, 2);
    const lignes = Math.ceil(hauteur / TAILLE);

    canvas.width = largeur * densite;
    canvas.height = hauteur * densite;
    ctx.scale(densite, densite);
    ctx.font = `${TAILLE - 2}px monospace`;

    // Chaque goutte part d'une hauteur au hasard pour remplir l'écran tout de suite.
    const gouttes = Array.from({ length: Math.ceil(largeur / TAILLE) }, () => Math.floor(Math.random() * lignes));

    function avancer() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.055)';
        ctx.fillRect(0, 0, largeur, hauteur);
        ctx.fillStyle = '#34d673';
        gouttes.forEach((ligne, colonne) => {
            ctx.fillText(Math.random() < 0.5 ? '0' : '1', colonne * TAILLE, ligne * TAILLE);
            gouttes[colonne] = ligne > lignes ? 0 : ligne + 1;
        });
    }

    // Quelques pas d'avance : l'image est complète même sans animation.
    for (let pas = 0; pas < 40; pas++) avancer();
    if (animationsReduites()) return;

    const debut = performance.now();
    let dernier = debut;
    requestAnimationFrame(function image(temps) {
        if (temps - dernier >= INTERVALLE) {
            avancer();
            dernier = temps;
        }
        if (temps - debut < DUREE) requestAnimationFrame(image);
    });
}
