// Pluie de 0 et de 1 affichée derrière la fenêtre d'un projet.

import { animationsReduites } from './mouvement.js';

const TAILLE_TEXTE = 14;

export function creerPluieBinaire(canvas) {
    const ctx = canvas.getContext('2d');
    let gouttes = [];
    let animation = null;

    function dessiner() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#00ff41';
        ctx.font = `${TAILLE_TEXTE}px monospace`;

        gouttes.forEach((ligne, colonne) => {
            const y = ligne * TAILLE_TEXTE;
            ctx.fillText(Math.random() < 0.5 ? '0' : '1', colonne * TAILLE_TEXTE, y);
            const recommencer = y > canvas.height && Math.random() > 0.975;
            gouttes[colonne] = recommencer ? 1 : ligne + 1;
        });

        animation = requestAnimationFrame(dessiner);
    }

    function demarrer() {
        if (animation !== null || animationsReduites()) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        gouttes = Array(Math.floor(canvas.width / TAILLE_TEXTE)).fill(1);
        canvas.classList.add('active');
        dessiner();
    }

    function arreter() {
        cancelAnimationFrame(animation);
        animation = null;
        canvas.classList.remove('active');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    return { demarrer, arreter };
}
