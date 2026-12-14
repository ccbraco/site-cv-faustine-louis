# Site CV — Faustine Louis, PhD

Site personnel en HTML, CSS et JavaScript, sans framework ni étape de build.

## Contenu

- `index.html` : la page unique (à propos, parcours, compétences, engagements, projets, contact)
- `style.css` : styles, thème clair/sombre, responsive
- `script.js` : menu mobile, thème, filtre du parcours, animations, fond « cellules »
- `assets/` : photo, visuels des projets et logos des technologies (`assets/tech/`)
- La liste des technologies est en haut de `script.js` (tableau `TECHS`) : ajoutez ou retirez une ligne pour la modifier
- `CV-Faustine-Louis.pdf` : CV téléchargeable depuis le bouton du haut de page

## Déployer sur GitHub Pages

1. Copiez ces fichiers à la racine du dépôt `cv-faustine-louis`.
   Vous pouvez garder l'ancien site dans un dossier `archive/` si vous le souhaitez.
2. Commit et push :
   ```bash
   git add .
   git commit -m "Nouveau site CV"
   git push
   ```
3. Sur GitHub : **Settings → Pages → Build and deployment**,
   Source : *Deploy from a branch*, branche `main`, dossier `/ (root)`.
4. Le site est en ligne après une minute environ sur
   `https://ccbraco.github.io/cv-faustine-louis/`.

Pour utiliser votre nom de domaine (par exemple `cv-faustine-louis.com`), ajoutez-le dans
**Settings → Pages → Custom domain**, puis créez chez votre registrar un enregistrement
`CNAME` pointant vers `ccbraco.github.io`.

## Mettre à jour

- Le texte se modifie directement dans `index.html`.
- Les couleurs se changent en haut de `style.css` (variables `--accent` et `--accent-2`).
- Pour changer le CV, remplacez `CV-Faustine-Louis.pdf` en gardant le même nom.
