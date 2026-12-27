# Le Voyage des Griots — page de présentation

Page du jeu d'aventure 3D **Le Voyage des Griots**, à la rencontre des cultures de Côte d'Ivoire.

- **Jouer en ligne :** https://culturecigame.vercel.app/
- **Windows et Android :** [dernière version](https://github.com/killersd37/voyage-des-griots/releases/latest)

## Modifier la page
Les textes et les listes sont dans `construire.mjs`, le style dans `style.css`. Après une modification :

```
node construire.mjs
```

`index.html`, `robots.txt` et `sitemap.xml` sont refaits. La page ne dépend d'aucune bibliothèque.

## Publier une nouvelle version du jeu
Créer une « release » GitHub avec deux fichiers nommés exactement `LeVoyageDesGriots.exe` et `LeVoyageDesGriots.apk` : les boutons de la page mènent toujours à la dernière. Changer ensuite le numéro et la taille dans `construire.mjs`.

## Licences et crédits
- Modèles 3D, images et musique : créés pour le projet.
- Polices Lilita One et Nunito : SIL Open Font License (`polices/`).
- Jeux Windows et Android : [Godot Engine](https://godotengine.org/license), licence MIT.
- Voix de synthèse de la vidéo : Piper, voix Siwis (SIWIS French Speech Synthesis Database, CC-BY 4.0).

Personnages, dialogues et fêtes : fiction. Objets, tenues et bâtiments : évocations stylisées, à faire relire par un spécialiste.

`google9e15cf2b8ebd72a3.html` prouve à Google que le site appartient au compte du projet : ne pas le supprimer.
