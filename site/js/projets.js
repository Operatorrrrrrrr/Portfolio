// Point d'entrée de projets/projet.html. Le contenu vient de data/projets.js.

import { projets } from '../data/projets.js';
import { afficherCartes } from './modules/cartes-projets.js';
import { creerFenetre } from './modules/fenetre-projet.js';
import { creerPluieBinaire } from './modules/pluie-binaire.js';

const pluie = creerPluieBinaire(document.getElementById('matrix-bg'));
const ouvrirProjet = creerFenetre(document.getElementById('project-modal'), pluie);

afficherCartes(document.querySelector('.grille-projets'), projets, ouvrirProjet);
