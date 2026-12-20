# Londres 2026 — carnet de voyage

Petit site pour téléphone : le programme jour par jour sur une carte, et une fiche par lieu (photo, histoire, vocabulaire, plans du vlog). Il marche sans réseau une fois ouvert.

## Ce qu'il y a dans le dossier

| Fichier | À quoi il sert |
| --- | --- |
| `data.js` | **Le programme.** Le seul fichier à modifier pour changer le contenu. |
| `photos/` | Les photos des lieux (JPEG ou WebP, idéalement 1200 px de large). |
| `index.html`, `style.css`, `app.js` | Le site lui-même. |
| `sw.js` | Garde le site sur le téléphone pour qu'il marche hors ligne. |
| `manifest.webmanifest`, `icons/` | Permet de l'ajouter à l'écran d'accueil comme une appli. |

## Mettre en ligne sur GitHub Pages

1. Crée un dépôt sur GitHub, par exemple `londres`.
2. Envoie tout le contenu de ce dossier à la racine du dépôt.
3. Dans le dépôt : **Settings → Pages → Branch : main, dossier / (root) → Save**.
4. Après une minute, le site est à l'adresse `https://<ton-pseudo>.github.io/londres/`.

## L'installer sur les téléphones

- **iPhone** : ouvrir l'adresse dans Safari → bouton Partager → **Sur l'écran d'accueil**.
- **Android** : ouvrir l'adresse dans Chrome → menu ⋮ → **Ajouter à l'écran d'accueil**.

Ouvre-le une fois avec du réseau (wifi de l'hôtel par exemple) : tout est alors gardé sur le téléphone, photos comprises.

## Mettre à jour le contenu

1. Modifie `data.js` (et ajoute les photos dans `photos/`).
2. Dans `sw.js`, augmente le numéro de `londres-v3` (v3, v4, etc.) à chaque mise à jour.
3. Envoie les fichiers sur GitHub. Le téléphone récupère la nouvelle version la prochaine fois qu'il a du réseau ; elle s'affiche à l'ouverture suivante.

## Tester sur l'ordinateur

Ouvrir `index.html` directement marche pour regarder, mais le mode hors ligne ne fonctionne qu'à travers un petit serveur :

```
cd dossier-du-site
python3 -m http.server 8000
```

puis aller sur http://localhost:8000.

## Crédits photos

Les photos viennent de Wikimedia Commons, sous licences libres (CC BY, CC BY-SA, GFDL, domaine public). L'auteur et la licence de chaque photo sont affichés dans sa fiche et listés dans `data.js` (`window.CREDITS`) : gardez-les si vous partagez le site.
