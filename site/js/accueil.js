// Point d'entrée de index.html : chaque module gère une partie de la page.

import { machineAEcrire } from './modules/machine-a-ecrire.js';
import { initApparitions } from './modules/apparition.js';
import { initNavigation } from './modules/navigation.js';
import { initSectionsDetail } from './modules/sections-detail.js';
import { initCarrousel } from './modules/carrousel.js';
import { initSnake } from './modules/snake.js';

machineAEcrire(document.getElementById('typewriter-text'));
initApparitions();
initNavigation();
initSectionsDetail();
initCarrousel();
initSnake();
