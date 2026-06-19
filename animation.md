Le site est fonctionnel, mais il manque une vraie couche d’animations et d’esthétique.

Merci d’ajouter une “motion pass” complète avec Framer Motion.

Objectif :  
Rendre le site plus vivant, immersif et K-Pop aesthetic, sans animation agressive.

À ajouter :

1\. Animations au scroll

Chaque section doit apparaître progressivement quand elle entre dans le viewport :

\* fade in  
\* slide up léger  
\* stagger des cartes  
\* scale très subtil  
\* une seule fois au premier passage

Utiliser Framer Motion avec \`whileInView\`, \`viewport={{ once: true, amount: 0.2 }}\`.

2\. Composants motion réutilisables

Créer :

\* \`RevealSection\`  
\* \`RevealCard\`  
\* \`StaggerContainer\`  
\* \`FloatingDecorations\`

Pour éviter de répéter le code partout.

3\. Hero plus vivant

Ajouter :

\* particules douces  
\* étoiles flottantes  
\* gradient animé très subtil  
\* avatar avec mouvement de respiration  
\* texte qui apparaît en cascade  
\* CTA avec effet glow léger

4\. Cartes plus premium

Sur les cartes K-Pop, Roblox, rêves, créations :

\* hover lift  
\* glow pastel  
\* border gradient  
\* effet glassmorphism léger  
\* micro rotation très subtile  
\* transition douce

5\. Navigation

Ajouter :

\* smooth scroll  
\* active section indicator  
\* petit effet underline animé sur les liens  
\* bouton “retour en haut” animé

6\. Birthday Banner

Ajouter :

\* 3 balons de couleurs différents et qui bouge légèrement  maintenant et  confettis bien légers qui leurs nombre augmentent le jour de l'anniversaire ,    
\* sparkles  
\* animation douce du texte  
\* compteur avec chiffres animés

7\. Sections spécifiques

K-Pop :

\* cartes type photocard avec shimmer léger  
\* badges animés

YouTube :

\* cartes vidéos qui apparaissent en cascade  
\* hover preview style doux  
\* badge “créé par Mayssene”

Rêves :

\* cartes avec icônes flottantes  
\* progression visuelle pour le rêve YouTube “1 million d’abonnés”

Atelier créatif :

\* timeline animée  
\* éléments dessin/peinture qui apparaissent au scroll

Vers le collège :

\* timeline  animée ave flèche qui relis les cartes   :  verticale (mobile) , verticale  et horizontale (descktop)  
\* chaque étape apparaît progressivement

Livre d’or :

\* messages comme lettres/cartes qui se révèlent une par une

8\) Performance

Les animations doivent rester légères :

\* pas de grosses librairies inutiles  
\* pas d’animation permanente lourde  
\* éviter les re-render inutiles  
\* utiliser transform/opacity plutôt que top/left

Critère de réussite :  
Quand on scrolle, le site doit donner l’impression d’un univers qui se découvre progressivement, pas d’une simple liste de cartes statiques.

