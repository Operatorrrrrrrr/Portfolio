# Journal des modifications

## À venir (branche `competence-sha256`)

- Réseaux et sécurité : compétences SHA-256 et Bash, avec l'outil de contrôle d'intégrité.

## 1er janvier 2027, fiche Roue de la Fortune

- Nouvelle fiche « Roue de la Fortune », réalisée en stage chez Orbya Agency, avec son illustration.
- Le site vitrine est présenté comme un projet personnel.

## 1er janvier 2027, réalisations triées

- Mes Réalisations : six domaines au lieu de cinq : réseaux et virtualisation d'abord, puis développement, et le reste. Le stage chez Orbya Agency est mentionné.
- « Cryptographie » devient « Chiffrement de César », rangé dans Programmation. Le jeu Snake rejoint aussi cette section.
- Compétences et certifications du CV ajoutées.
- Secourisme : une fiche « Stage en caserne » avec son illustration.

## 1er janvier 2027, fondu des textes dans Safari

- Corrigé : dans Safari, les textes et les boutons restaient figés pendant le défilement puis surgissaient d'un coup.
- Accueil : le fondu des textes dure 0,8 seconde.

## 1er janvier 2027, clignotement des textes

- Accueil : les textes apparaissent plus tôt, en fondu d'une seconde.
- Corrigé : les textes clignotaient quand on ralentissait à certains endroits (défaut présent depuis l'origine).
- Corrigé : avec l'option « réduire les animations » du système, les textes apparaissaient d'un coup.

## 31 décembre 2026, retour au défilement d'origine

- Accueil : les textes et les boutons apparaissent et s'effacent exactement comme sur le site d'origine.
- Fonds de l'accueil en JPEG, comme à l'origine : ils se décodent plus vite que le WebP à cette taille.

## 31 décembre 2026, essai d'apparition plus tôt et plus lente (annulé)

- Accueil : les textes apparaissent plus tôt au défilement, plus doucement, et restent affichés
  tant qu'ils sont à l'écran.

## 31 décembre 2026, nouveau CV

- Nouveau CV, sans téléphone ni métadonnées.
- À propos : « deuxième année » au lieu de « première année », comme sur le CV.
- « Mes Réalisations » : le menu n'est plus coupé dans une fenêtre d'environ 1 000 px.

## 31 décembre 2026, page « Mes Réalisations »

### Modifié
- Page « Mes Réalisations » refaite : une section par domaine, avec ses compétences puis les réalisations
  qui les montrent. Les textes se lisent directement, sans fenêtre à ouvrir.
- Tout le contenu de la page est dans un seul fichier, `site/data/realisations.js`.
- La pluie binaire passe derrière le titre et s'arrête seule après 4,5 secondes.

### Retiré
- Mentions « Samba » et « NLP ».

## 31 décembre 2026, défilement et compétences

### Ajouté
- Compétences du profil LinkedIn sur la page « Mes Réalisations », à modifier dans `site/data/competences.js`.

### Corrigé
- Accueil : les textes apparaissent de nouveau au même moment du défilement que sur le site d'origine.
  La version du 30 décembre avait changé ce réglage sur les écrans de moins de 700 px de haut.

## 30 décembre 2026

Le visuel est conservé. Seuls changements visibles : téléphone retiré, chevauchements corrigés
sur petits écrans, contour de focus au clavier, vert des boutons plus foncé.

### Sécurité et vie privée
- Téléphone retiré de la page et du CV.
- CSP stricte, Trusted Types et politique de référent. Plus de `innerHTML`.
- Police hébergée sur le site : plus aucune requête vers Google.
- Actions GitHub épinglées par SHA, permissions minimales, Dependabot.
- Seul le dossier `site/` est publié. Fichiers `.DS_Store` supprimés.

### Corrigé
- Textes invisibles sur les écrans courts, par exemple un téléphone à l'horizontale.
- Menu et boutons qui recouvraient le texte sur mobile.
- Projets, carrousel et fenêtres inutilisables au clavier.
- Snake : deux touches rapides faisaient perdre, la nourriture pouvait apparaître sur le serpent.

### Amélioré
- Images allégées de 3,2 Mo à 0,9 Mo, avec des versions pour mobile.
- CSS et JavaScript rangés par module, projets regroupés dans `site/data/projets.js`.
- Titre, description, aperçu de partage, favicon, sitemap et page 404.
