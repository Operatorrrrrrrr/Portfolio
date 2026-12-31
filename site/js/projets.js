// Point d'entrée de projets/projet.html. Le contenu vient de data/realisations.js.

import { domaines } from '../data/realisations.js';
import { afficherDomaines } from './modules/domaines.js';
import { lancerPluieBinaire } from './modules/pluie-binaire.js';

afficherDomaines(document.getElementById('domaines'), document.querySelector('.menu-domaines'), domaines);
lancerPluieBinaire(document.getElementById('pluie'));
