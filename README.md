# Site du Grand Raid des Cathares

Site statique construit avec [Eleventy](https://www.11ty.dev/) et publié par Cloudflare Pages.
Toutes les pages sont de simples fichiers texte (Markdown) dans le dossier `src/`.

## Où se trouve quoi

| Ce que vous voulez changer | Fichier |
| --- | --- |
| Page d'accueil | `src/index.md` |
| Une course (chiffres, date, textes, résultats PDF) | `src/courses/<nom-de-la-course>.md` (le haut du fichier contient la fiche : distance, date, heure…) |
| FAQ, tarifs, règlement, bénévoles, photos, partenaires… | `src/<nom-de-la-page>.md` |
| Menu, e-mail de contact, réseaux sociaux, lien d'inscription | `src/_data/site.json` |
| Images et PDF | `src/u/<année>/<mois>/` |
| Couleurs et mise en page | `src/assets/style.css` |

## Règles pour Claude

- Une demande = une modification ciblée. Ne pas reformuler le reste de la page.
- Les dates et chiffres d'une course se changent dans le haut du fichier de la course : la liste de l'accueil se met à jour toute seule.
- Nouvelle image ou PDF : le ranger dans `src/u/<année>/<mois>/` et y faire référence par `/u/<année>/<mois>/<fichier>`.
- Toujours travailler sur une branche, vérifier l'aperçu Cloudflare, puis fusionner dans `main` quand la personne dit « publie ».

## Commandes

```
npm install
npm start        # aperçu local sur http://localhost:8080
npm run build    # construit le site dans _site/
```

Réglages Cloudflare Pages : commande de build `npm run build`, dossier de sortie `_site`.
