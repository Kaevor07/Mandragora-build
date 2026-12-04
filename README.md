# Mandragora Build

Site communautaire non officiel consacré au jeu **Mandragora: Whispers of the Witch Tree** : planificateur de builds, compendium d'équipements, guides.

> Projet en cours de développement — phase 1 (initialisation).

## Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) (serveur de développement et build)
- [Oxlint](https://oxc.rs/) (analyse du code)
- Hébergement prévu : GitHub Pages

## Commandes

| Commande          | Rôle                                                   |
| ----------------- | ------------------------------------------------------ |
| `npm install`     | Installe les dépendances                               |
| `npm run dev`     | Lance le site en local (rechargement automatique)      |
| `npm run build`   | Vérifie les types puis génère le site dans `dist/`     |
| `npm run preview` | Sert localement la version générée dans `dist/`        |
| `npm run lint`    | Analyse le code                                        |

## Organisation du code

```
public/            Fichiers statiques servis tels quels
  images/  icons/  logo/
src/
  components/      Composants réutilisables
    navigation/  common/  layout/
  pages/           Une page par section du site
    Home/  Builds/  Classes/  Equipment/  Compendium/  Guides/
  features/        Modules fonctionnels (logique + composants dédiés)
    build-planner/  talent-tree/  equipment/
  data/            Données du jeu (vérifiées ou marquées comme provisoires)
    classes/  talents/  skills/  equipment/
  services/        Accès aux données, URL de partage, stockage…
  styles/          Styles globaux
  types/           Types TypeScript partagés
  App.tsx          Composant racine
  main.tsx         Point d'entrée
```

Les fichiers `.gitkeep` permettent seulement de versionner les dossiers encore vides ; ils peuvent être supprimés dès qu'un dossier contient un vrai fichier.

## Données du jeu

Aucune donnée du jeu n'est inventée. Toute donnée non vérifiée doit être explicitement marquée comme **provisoire**.
