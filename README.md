# Portfolio - base de départ (Astro + Tailwind)

## Installation

```sh
npm install
npm run dev
```

Le site est alors disponible sur http://localhost:4321

## Structure

```text
src/
├── components/
│   ├── ProjectGrid.tsx      # (React) grille de projets + filtre par technologie
│   ├── SkillCards.tsx       # (React) cartes de compétences qui se retournent
│   └── Modal.tsx            # (React) agrandissement d'une image au clic
├── database/
│   ├── projects.json        # Vos projets
│   ├── profile.json         # Nom, bio, chiffres, contact, liens
│   ├── skills.json          # Vos compétences
│   ├── parcours.json        # Votre parcours (épisodes)
│   └── types.ts             # Types TypeScript des données
├── layouts/
│   └── Layout.astro         # Nav, pied de page + animations globales (JS natif)
├── pages/
│   ├── index.astro          # Accueil qui se lit en scrollant → /
│   └── projets/
│       ├── index.astro      # Liste des projets         → /projets
│       └── [slug].astro     # Page d'un projet          → /projets/projet-1
└── styles/
    └── global.css           # Tailwind + design "comics" (noir, crème, jaune)
```

## Modifier le contenu

Tout se change dans `src/database/` (pas besoin de toucher au code) :

- `profile.json` : votre nom, présentation, chiffres, e-mail et liens. Ajoutez une photo dans `public/` puis mettez `"photo": "/ma-photo.jpg"`.
- `skills.json`, `parcours.json` : compétences et parcours.
- `projects.json` : projets (voir ci-dessous).

## Design et animations

- **Intro** : sur l'accueil, un livre de comics s'ouvre au clic (une fois par visite, ou bouton « Passer l'intro »). Elle ne s'affiche pas si le visiteur a activé « réduire les animations ».
- **Pages qui se tournent** : chaque section de l'accueil est une page de BD qui se tourne quand on arrive dessus ; entre deux URL (accueil, projets, fiche projet), les navigateurs récents font aussi tourner la page (`@view-transition` dans `global.css`).
- **Éléments de BD** : explosions (`.star`, `.sun`), cartouches de narration (`.capbox`), lignes de vitesse (`.speed`), trame de points, bulles (`.bub`), onomatopées (`.sfx`).
- Les couleurs et polices se règlent en haut de `src/styles/global.css` (`--color-ink`, `--color-acc`…).
- Les textes sont dans `src/database/*.json` ; les animations dans `Layout.astro` (JavaScript natif).

## Ajouter un projet

Ajoutez un objet dans `src/database/projects.json`. Le champ `slug` sert à construire
l'URL de la page du projet : il doit être unique, en minuscules, sans espaces ni accents.
Seuls les 5 premiers champs sont obligatoires, les autres sont optionnels.

```json
{
    "slug": "mon-nouveau-projet",
    "name": "Mon nouveau projet",
    "description": "Description du projet.",
    "image": "https://placehold.co/600x400",
    "technologies": ["Astro", "Tailwind"],

    "gallery": ["/captures/ecran-2.png"],
    "year": "2025",
    "context": "SAÉ 2.03",
    "role": "Développement",
    "duration": "3 semaines",
    "challenge": "Le problème de départ.",
    "solution": "Ce que vous avez fait.",
    "result": "Ce que ça a donné.",
    "stats": [{ "value": "98/100", "label": "score Lighthouse" }],
    "features": ["Fonctionnalité 1", "Fonctionnalité 2"],
    "link": "https://mon-projet.fr"
}
```

La page `/projets/mon-nouveau-projet` est générée automatiquement.

## Commandes

| Commande          | Action                                    |
| :---------------- | :---------------------------------------- |
| `npm run dev`     | Lance le serveur de développement         |
| `npm run build`   | Génère le site final dans `./dist/`       |
| `npm run preview` | Prévisualise le site généré               |

## Documentation

- Astro : https://docs.astro.build
- Tailwind CSS : https://tailwindcss.com/docs
