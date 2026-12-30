// Jeu Snake : 3 points ouvrent la page des projets.

const TAILLE = 20;        // cases par côté
const VITESSE = 300;      // millisecondes entre deux déplacements
const POINTS_A_FAIRE = 3;
const PAGE_PROJETS = 'projets/projet.html';

const DIRECTIONS = {
    up:    { x: 0, y: -1 },
    down:  { x: 0, y: 1 },
    left:  { x: -1, y: 0 },
    right: { x: 1, y: 0 },
};
const TOUCHES = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };

const memeCase = (a, b) => a.x === b.x && a.y === b.y;

export function initSnake() {
    const plateau = document.getElementById('jeu');
    const boutonLancer = document.getElementById('lancerJeu');
    const affichageScore = document.getElementById('score');
    if (!plateau || !boutonLancer || !affichageScore) return;

    const cases = Array.from({ length: TAILLE * TAILLE }, () => {
        const element = document.createElement('div');
        element.className = 'case';
        plateau.append(element);
        return element;
    });

    let serpent, direction, directionSuivante, nourriture, score;
    let minuterie = null;

    function placerNourriture() {
        do {
            nourriture = {
                x: Math.floor(Math.random() * TAILLE),
                y: Math.floor(Math.random() * TAILLE),
            };
        } while (serpent.some(partie => memeCase(partie, nourriture)));
    }

    function reinitialiser() {
        clearInterval(minuterie);
        minuterie = null;
        serpent = [10, 9, 8, 7].map(x => ({ x, y: 10 }));
        direction = directionSuivante = DIRECTIONS.right;
        score = 0;
        placerNourriture();
    }

    function afficher() {
        cases.forEach(element => { element.className = 'case'; });
        const caseDe = ({ x, y }) => cases[y * TAILLE + x];
        caseDe(nourriture).classList.add('nourriture');
        serpent.forEach((partie, i) => caseDe(partie).classList.add(i === 0 ? 'teteSerpent' : 'serpent'));
        affichageScore.textContent = `Score : ${score}`;
    }

    // Le demi-tour est comparé au dernier déplacement réel : deux touches
    // pressées très vite ne peuvent plus retourner le serpent sur lui-même.
    function tourner(nom) {
        const nouvelle = DIRECTIONS[nom];
        if (!nouvelle) return;
        const demiTour = nouvelle.x === -direction.x && nouvelle.y === -direction.y;
        if (!demiTour) directionSuivante = nouvelle;
    }

    function avancer() {
        direction = directionSuivante;
        const tete = { x: serpent[0].x + direction.x, y: serpent[0].y + direction.y };
        const horsPlateau = tete.x < 0 || tete.x >= TAILLE || tete.y < 0 || tete.y >= TAILLE;

        if (horsPlateau || serpent.some(partie => memeCase(partie, tete))) {
            reinitialiser();
            afficher();
            return;
        }

        serpent.unshift(tete);
        if (memeCase(tete, nourriture)) {
            score++;
            placerNourriture();
            if (score >= POINTS_A_FAIRE) {
                afficher();
                alert('Bravo ! Passons aux choses sérieuses.');
                reinitialiser();
                window.location.href = PAGE_PROJETS;
                return;
            }
        } else {
            serpent.pop();
        }
        afficher();
    }

    boutonLancer.addEventListener('click', () => {
        if (minuterie !== null) return;
        minuterie = setInterval(avancer, VITESSE);
        afficher();
    });

    document.addEventListener('keydown', evenement => {
        const nom = TOUCHES[evenement.key];
        if (minuterie === null || !nom) return;
        evenement.preventDefault(); // évite de faire défiler la page
        tourner(nom);
    });

    document.querySelectorAll('.snake-control').forEach(bouton => {
        bouton.addEventListener('click', () => {
            if (minuterie !== null) tourner(bouton.dataset.dir);
        });
    });

    window.addEventListener('pagehide', reinitialiser);
    reinitialiser();
}
