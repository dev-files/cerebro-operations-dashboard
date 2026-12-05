# Cerebro Operations Dashboard

# Prompt Lovable — prototype Cerebro Tools

Crée un prototype d'interface en français nommé **Cerebro Tools**. C'est un tableau de bord opérationnel personnel pour Cerebro, l'assistant d'Akim. L'objectif du prototype est de visualiser et de brainstormer le produit avant tout backend.

Contraintes strictes :

- Données fictives seulement, clairement identifiées comme telles dans l'interface.
- Aucun backend, aucune base de données, aucune authentification, aucun secret, aucun appel réseau réel.
- Aucune action externe : pas d'envoi de courriel, pas de candidature, pas de redéploiement, pas de réparation automatique.
- Pas de page marketing. La première vue est le tableau de bord de travail.
- Interface dense, lisible et calme, pensée pour un usage quotidien sur ordinateur et mobile.

Écrans demandés :

1. **Vue d'ensemble** : flux unifié des nouveautés et exceptions de tous les outils, avec sévérité, source, heure, preuve courte et action requise. État « rien de nouveau » visible quand le flux est vide. Compteurs : exceptions ouvertes, outils sains, outils en retard, dernier passage.
2. **Veille** : sources DV Lottery, missions freelance, recours collectifs Québec, SIMAP et financement ; dernière vérification, prochaine échéance, nouveautés et erreurs par source.
3. **OpsCheck** : sites et services surveillés, état sain/dégradé/en panne, latence, jours TLS restants, dernier contrôle et transitions récentes.
4. **RevueCode** : livraisons de Claude en attente de relecture, fichiers changés, tests, risques et correspondance avec le spec.
5. **InboxOps** : courriels triés par urgence, échéance, montant et action requise, sans bouton d'envoi ni de suppression.
6. **Outils** : carte des modules Veille, OpsCheck, RevueCode, InboxOps, DocCheck, CerebroOps et ScienceShorts, avec statut, runtime hébergé ou local, dernier passage et gain estimé.
7. **Architecture** : comparaison visuelle entre service unique modulaire et hybride isolé, avec les frontières déploiement/base/secrets et le contrat d'événements commun.

Interactions du prototype : filtres par outil et sévérité, recherche dans le flux, détail d'un événement dans un panneau latéral, bascule données fictives / rien de nouveau, et marqueurs visuels pour les décisions encore ouvertes.

Le prototype sert à valider l'expérience et les frontières du produit. Le vrai moteur sera construit ensuite dans le monorepo `akimsoule/cerebro-tools`.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9e92c92d-e164-4de8-a495-20b2cce4d303).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
