# Portfolio de Victor Daucourt

Site statique en HTML, CSS et JavaScript, sans framework ni étape de build.
En ligne : https://operatorrrrrrrr.github.io/Portfolio/

## Lancer le site sur son ordinateur

Dans un terminal, à la racine du dépôt :

```
python3 -m http.server 8000 --directory site
```

Puis ouvrir http://localhost:8000. Un double-clic sur `index.html` ne suffit pas :
les navigateurs refusent de charger les modules JavaScript sans serveur.
La page 404 ne s'affiche correctement qu'en ligne, car ses adresses commencent par `/Portfolio/`.

## Structure

Seul le dossier `site/` est publié.

| Emplacement | Rôle |
| --- | --- |
| `site/index.html` | Accueil, à propos, carrousel, contact |
| `site/projets/projet.html` | Page « Mes Réalisations » |
| `site/data/realisations.js` | **Tout le contenu de cette page** : domaines, compétences, réalisations |
| `site/css/commun.css` | Règles communes : focus, animations réduites, pied de page |
| `site/css/accueil/`, `site/css/projets/` | Un fichier par partie de la page |
| `site/js/accueil.js`, `site/js/projets.js` | Points d'entrée de chaque page |
| `site/js/modules/` | Un module par fonction |
| `.github/workflows/static.yml` | Mise en ligne |

## Modifications courantes

**Page « Mes Réalisations ».** Tout se passe dans `site/data/realisations.js` :

- ajouter une compétence : écrire son nom dans la bonne `liste` ;
- ajouter une réalisation : copier un bloc `{ titre: ... }` dans `realisations`, changer les textes
  et ranger l'image dans `site/images/` (1024 x 775, WebP ; le bas de l'image est coupé) ;
- ajouter un domaine : copier un bloc `{ id: ... }` entier. La section et le lien du menu se créent seuls.

**Changer une couleur.** Modifier les variables `:root` dans `css/accueil/base.css` ou `css/projets/base.css`.

**Ajouter une section qui s'ouvre.** Donner à la section un `id`, la classe `detail-section`, `data-parent`
et `hidden`, puis ajouter un bouton avec `data-toggle="id-de-la-section"` et `aria-expanded="false"`.

**Ajouter une page.** Copier `site/projets/projet.html`, changer le titre, la description et l'adresse
`canonical`, puis ajouter la page à `site/sitemap.xml`. Garder la balise CSP en haut du `<head>`.

**Remplacer le CV.** Remplacer `site/CV.pdf` après en avoir retiré le téléphone, l'adresse et les métadonnées.

Le carrousel de l'accueil est prévu pour trois cartes exactement.

## Règles de sécurité

- La CSP interdit les scripts et styles écrits dans le HTML, ainsi que toute ressource externe.
  Un `style="..."` ou un `onclick="..."` sera donc ignoré : utiliser les fichiers CSS et JS.
- Ne jamais utiliser `innerHTML` : Trusted Types le bloque. Utiliser `creer()` de `js/modules/dom.js`.
- Aucun secret, téléphone ni adresse dans le dépôt : tout ce qui est ici est public.

## Mettre en ligne

1. Travailler sur une branche, puis ouvrir une pull request vers `main`.
2. La fusion dans `main` lance la mise en ligne automatiquement.

Réglage obligatoire : dans GitHub, Settings > Pages > Source doit être sur **GitHub Actions**.
Avec « Deploy from a branch », GitHub publierait la racine du dépôt au lieu de `site/`.

Pour annuler une mise en ligne : `git revert <commit>`, puis pousser. Le site d'origine est le commit `53b2406`.

## Limites connues de GitHub Pages

- Pas d'en-têtes personnalisés, donc pas de `frame-ancestors` : le site peut être affiché dans une iframe.
  Le risque est faible, car il n'a ni compte ni formulaire.
- `robots.txt` n'est lu par les moteurs qu'à la racine d'un domaine. Il servira surtout avec un domaine personnel ;
  en attendant, `sitemap.xml` peut être déclaré dans la Google Search Console.
