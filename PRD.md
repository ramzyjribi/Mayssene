# PRD - Mayssene World

## Vision

Créer un site personnel moderne, immersif et évolutif pour Mayssene.

Le site doit refléter sa personnalité, ses passions et ses rêves tout en restant adapté à une jeune fille de 11 ans qui entrera bientôt au collège.

L'objectif n'est pas de créer un site enfantin, mais un univers personnel inspiré de l'esthétique K-Pop moderne, des journaux visuels coréens et des portfolios créatifs.

Le site doit pouvoir évoluer pendant plusieurs années sans nécessiter une refonte complète.

---

## Public cible

### Principal

- Mayssene
- Famille proche
- Amis

### Secondaire

- Visiteurs découvrant sa chaîne YouTube
- Camarades de classe
- Passionnés de K-Pop

---

## Contraintes de confidentialité

- Afficher uniquement le prénom Mayssene.
- Ne jamais afficher :
  - adresse
  - école
  - ville précise
  - numéro de téléphone
  - nom de famille
  - informations privées
- Site semi-public.
- Ne pas permettre aux visiteurs de publier directement du contenu dans le MVP.
- Éviter les analytics intrusifs.
- Les photos personnelles identifiantes doivent être validées avant publication.

---

## Objectifs

1. Célébrer son anniversaire chaque année.
2. Mettre en avant sa personnalité.
3. Valoriser sa créativité.
4. Mettre en avant sa chaîne YouTube.
5. Présenter son univers K-Pop.
6. Créer un souvenir numérique durable.
7. Préparer l'évolution future du site.

---

## MVP V1

La V1 doit être une page unique immersive, mobile-first, avec ancres de navigation.

Sections incluses dans le MVP :

- Home / Hero
- Birthday Banner
- AnimatedAvatar
- Aujourd'hui Mayssene aime
- Mon univers
- Ma chaîne YouTube
- Mon studio créatif
- Mon univers K-Pop
- Roblox Corner
- Mes rêves
- Mon futur
- Vers le collège
- Livre d'or
- Footer

Fonctionnalités repoussées en V2 :

- Journal de Mayssene
- Galerie complète
- Capsule temporelle
- Succès
- Messages visiteurs
- Récupération automatique YouTube via API

---

## Stack technique

- Next.js
- TypeScript
- TailwindCSS
- Framer Motion
- shadcn/ui
- Lucide Icons

Déploiement :

- Vercel

Le site doit être responsive et parfaitement adapté au smartphone, à la tablette et au desktop.

Important : cette version de Next.js peut contenir des changements importants. Lire la documentation pertinente dans `node_modules/next/dist/docs/` avant d'écrire du code Next.js.

---

## Architecture de contenu

Le contenu doit être facilement modifiable sans toucher aux composants.

Prévoir des fichiers de données typés :

- `data/youtubeVideos.ts`
- `data/guestbookMessages.ts`
- `data/kpop.ts`
- `data/dreams.ts`
- `data/interests.ts`

Objectif :

- séparer les données de l'interface
- faciliter les modifications futures
- préparer la V2 sans refonte

---

## Assets

Dossiers prévus :

- `/public/groupe` : photos des groupes préférés
- `/public/bias` : photos des chanteuses préférées
- `/public/pays` : photos de Corée du Sud et du Japon
- `/public/avatar` : images de l'avatar animé

Note : utiliser `/public/bias` plutôt que `/public/biqs`.

Des placeholders ou images générées peuvent être utilisés si certains visuels sont absents ou insuffisants.

Pour les images K-Pop, prévoir des visuels locaux optimisés avec `next/image`. Vérifier autant que possible les droits d'utilisation des images, car le site est semi-public.

---

## Direction artistique

### Ambiance

- K-Pop esthétique
- Douce
- Féminine
- Moderne
- Élégante
- Positive

Éviter :

- les thèmes trop bébé
- les couleurs trop saturées
- les animations agressives

---

## Palette

Couleurs principales :

- Blanc cassé
- Lavande douce
- Rose pastel
- Or doux
- Marron pastel

Recommandation :

- utiliser le blanc cassé et la lavande comme base
- utiliser le rose et l'or comme accents
- éviter un rendu trop sucré ou trop enfantin

Accents :

- dégradés subtils
- effets glow légers
- ombres douces

---

## Langue et ton

- Site en français uniquement.
- Le site parle à la première personne.
- Exemple : "Bienvenue dans mon univers".
- Ton doux, personnel, positif et naturel.

---

## Navigation

Le site est une seule page immersive avec ancres.

Exemples d'ancres :

- `#accueil`
- `#univers`
- `#youtube`
- `#kpop`
- `#roblox`
- `#reves`
- `#livre-or`

---

## Home Page

### Hero

Contenu :

Titre :

> Bienvenue dans mon univers ✨

Sous-titre :

> K-Pop • Création vidéo • Danse • Roblox

Avatar anime fourni séparément.

CTA :

> Découvrir mon univers

Animations :

- étoiles flottantes
- particules douces
- micro parallaxe

Les animations doivent respecter `prefers-reduced-motion`.

---

## AnimatedAvatar

Créer un composant React/Next.js `AnimatedAvatar` pour rendre l'avatar anime de Mayssene vivant, doux et attachant.

Le composant doit renforcer l'identité du site sans animation agressive.

### Images disponibles

Les 5 images PNG transparentes ont la même taille et le même cadrage :

- `/public/avatar/avatar_neutre.png`
- `/public/avatar/avatar_sourire.png`
- `/public/avatar/avatar_blink.png`
- `/public/avatar/avatar_wink.png`
- `/public/avatar/avatar_coucou.png`

### Comportement souhaité

Au chargement de la page et au scroll :

1. afficher d'abord `avatar_neutre.png`
2. faire 1 ou 2 clignements rapides avec `avatar_blink.png`
3. après un court délai, passer à `avatar_sourire.png`
4. faire un petit clin d'œil avec `avatar_wink.png`
5. finir avec `avatar_coucou.png`
6. revenir ensuite à `avatar_neutre.png`

En hover :

- le personnage doit sourire naturellement
- ajouter une animation CSS douce : léger zoom, respiration ou mouvement subtil

Au click :

- lancer une séquence courte :
  - sourire
  - clin d'œil
  - coucou
  - retour au neutre

En arrière-plan :

- ajouter un clignement automatique aléatoire toutes les 4 à 8 secondes
- éviter de lancer un clignement si une autre animation est déjà en cours

### Contraintes techniques

- Next.js avec React et TypeScript
- utiliser `next/image`
- créer un composant client avec `"use client"`
- utiliser `useState`, `useEffect`, `useRef`, `useCallback`
- nettoyer tous les timers dans `useEffect`
- éviter les conflits entre hover, click, intro et clignement automatique
- code propre, réutilisable et typé

Fichier :

- `components/AnimatedAvatar.tsx`

Prévoir un exemple d'utilisation dans une page Next.js.

Style :

- avatar centré
- transition douce entre les images
- petit effet de respiration très léger
- curseur pointer
- pas d'animation agressive
- rendu naturel et attachant

---

## Birthday Banner

La Birthday Banner doit revenir chaque année.

Date de naissance configurable :

```ts
export const birthDate = "2015-06-22";
```

Date d'anniversaire :

- 22 juin

### Logique annuelle

Avant le 22 juin :

- afficher un compte à rebours temps réel
- calculer le prochain âge automatiquement selon l'année courante

Le 22 juin :

- afficher : `🎂 Joyeux {âge}ème anniversaire Mayssene !`
- animation confettis

Pendant 7 jours après le 22 juin :

- afficher une version célébration simplifiée ou un message de remerciement

Après les 7 jours :

- masquer la bannière ou afficher une version discrète

### Cas spécial 2026

En 2026, Mayssene fête ses 11 ans.

Avant le 22 juin 2026 :

- compte à rebours vers ses 11 ans

Le 22 juin 2026 :

- afficher : `🎂 Joyeux 11ème anniversaire Mayssene !`

Pendant 7 jours après :

- message simplifié

Le composant ne doit pas être limité à 2026.

---

## Section - Aujourd'hui Mayssene aime

- 🎵 K-Pop
- 💃 Danse
- 🎮 Roblox
- 🎬 Montage vidéo
- 🎨 Décoration

### Demain je pourrais découvrir

- 📚 Lecture
- 📸 Photographie
- 🎨 Peinture
- 🧪 Sciences
- 🩺 Médecine

---

## Section - Mon univers

Cartes interactives :

- K-Pop
- Roblox
- Danse
- Création vidéo
- Voyages

Animation au survol.

---

## Section - Ma chaîne YouTube

Chaîne :

[https://youtube.com/@glow_chiyeonie](https://youtube.com/@glow_chiyeonie)

Vidéo de présentation :

[https://www.youtube.com/watch?v=Qdq03ngI8Pw](https://www.youtube.com/watch?v=Qdq03ngI8Pw)

Message :

> Je réalise moi-même mes montages vidéos.

### MVP

Ne pas intégrer l'API YouTube au départ.

Utiliser une sélection manuelle simple dans :

- `data/youtubeVideos.ts`

Structure proposée :

```ts
export type YouTubeVideoType = "presentation" | "short" | "video";

export type YouTubeVideo = {
  title: string;
  type: YouTubeVideoType;
  url: string;
  thumbnail?: string;
  description: string;
  featured?: boolean;
};
```

Vidéos à configurer :

- présentation : `https://www.youtube.com/watch?v=Qdq03ngI8Pw`
- short : `https://www.youtube.com/shorts/HQ3OHOhtrJg`
- short : `https://www.youtube.com/shorts/JECu-7W-Eow`
- short : `https://www.youtube.com/shorts/r_SgzQw-Qi8`
- short : `https://www.youtube.com/shorts/RtRfuClmpDQ`
- short : `https://www.youtube.com/shorts/kfdIuaP_-Tg`
- short : `https://www.youtube.com/shorts/0jRQRNg1Mjo`

Fonctionnalités :

- grille responsive
- lecteur intégré pour la vidéo mise en avant
- cartes pour shorts et vidéos
- ouverture YouTube

### Préparation V2

L'architecture doit permettre plus tard d'ajouter une récupération automatique des dernières vidéos via l'API YouTube.

---

## Section - Mon studio créatif

Objectif :

Mettre en avant sa créativité.

Contenu :

- montage vidéo
- création de shorts
- édition
- effets
- storytelling

Présentation sous forme de timeline.

---

## Section - Mon univers K-Pop

Page immersive dans la page principale.

### Mes groupes favoris

- BLACKPINK
- BABYMONSTER
- KATSEYE
- ILLIT

### Mes Bias

- Rosé
- Nayeon
- Rora
- Pharita
- Ella

Contenu à placer dans :

- `data/kpop.ts`

---

## Section - Roblox Corner

Contenu :

- jeu préféré : Brookhaven
- captures d'écran
- moments préférés

Design inspiré d'un carnet de collection.

---

## Section - Mes rêves

Affichage sous forme de cartes.

Objectifs :

- Devenir pédiatre
- Voyager en Corée du Sud
- Voyager au Japon
- Atteindre 1 million d'abonnés sur YouTube un jour
- Découvrir de nouvelles passions et apprendre plein de choses

Contenu à placer dans :

- `data/dreams.ts`

---

## Section - Mon futur

Titre :

> Quand je serai grande

Carte principale :

> 👩‍⚕️ Future pédiatre

Présentation :

- expliquer pourquoi ce métier l'inspire
- garder un ton personnel et positif

---

## Section - Vers le collège

Timeline :

```text
Aujourd'hui
↓
Dernière année primaire
↓
Entrée au collège
↓
Nouveaux défis
↓
Nouveaux rêves
```

Objectif :

Créer un souvenir de cette période de transition.

---

## Livre d'or

Le livre d'or est en lecture seule dans le MVP.

Les visiteurs ne peuvent pas publier de message.

Les messages définitifs ne sont pas encore disponibles.

Prévoir des messages temporaires faciles à modifier dans :

- `data/guestbookMessages.ts`

Structure proposée :

```ts
export type GuestbookMessage = {
  author: string;
  relation: "Papa" | "Maman" | "Sœur" | "Famille" | "Amis";
  message: string;
};
```

Catégories prévues :

- Papa
- Maman
- Sœur
- Famille
- Amis en V2

Messages temporaires :

- Papa : `Message à compléter...`
- Maman : `Message à compléter...`
- Sœur : `Message à compléter...`
- Famille : `Message à compléter...`

---

## Footer

Citation inspirante :

> N'arrête jamais de rêver.

Liens :

- YouTube
- Retour en haut

---

## V2

### Journal de Mayssene

Mini blog personnel.

Types de contenus :

- nouvelles vidéos
- découvertes K-Pop
- danse
- Roblox
- voyages

Note confidentialité : éviter les informations sur l'école ou tout élément privé.

### Galerie

Photos et souvenirs.

### Capsule temporelle

Message à ouvrir dans plusieurs années.

### Succès

Réalisations et moments importants.

### YouTube automatique

Ajouter une récupération automatique des dernières vidéos via l'API YouTube.

### Messages visiteurs

Éventuellement permettre des messages visiteurs après validation/modération.

---

## Performance et accessibilité

Objectifs Lighthouse :

- Performance > 90
- Accessibility > 95
- SEO > 90

Contraintes :

- site mobile-first
- images optimisées avec `next/image`
- animations compatibles avec `prefers-reduced-motion`
- textes lisibles sur mobile
- contraste suffisant
- navigation clavier correcte
- pas d'animations agressives

---

## Critères de réussite

Le site doit donner l'impression d'entrer dans l'univers personnel de Mayssene.

Le résultat attendu est un mélange entre :

- portfolio créatif
- journal visuel
- univers K-Pop
- souvenir numérique évolutif

Le site doit rester pertinent pendant au moins 3 à 5 ans.
