# Pour l'agent

Ce dépôt est le squelette d'une app Pono. Il suit la forme d'une app Pono (skill `app-shape`).
Lis d'abord :

1. `PRODUCT.md` — pour qui, et ce que l'application doit faire.
2. `.pono/plan.yaml` — le plan : phases, tâches, critères, dates. Travaille sur la tâche donnée.
3. `pono.yaml` — la stack, les skills actifs et les règles du projet.
4. `src/features/<fonctionnalité>/README.md` — avant de toucher une fonctionnalité, lis le sien.
5. `DESIGN.md` — avant de toucher une page : l'univers, les jetons, les règles visuelles.
6. `src/content.ts` — **tous** les textes visibles sont là : on les change là, jamais en dur dans un
   composant.

Où va le code : une page dans `src/routes/` (mince, elle appelle une fonctionnalité) ; une
fonctionnalité dans `src/features/<nom>/` avec son `README.md`, ses règles dans `domain.ts` et ses
appels serveur dans `server.ts` ; un fournisseur (paiement, e-mail, stockage) dans `src/platform/` ;
les styles dans `src/design/` (l'univers choisi dans `world.css`).

- Lancer : `pnpm dev` (port 3000). Vérifier : `pnpm check` (types, forme, design, build) avant de pousser.
- Aucune clé dans le code ni dans un commit : les clés de développement sont des variables posées
  par la personne dans la console Pono.
- Mise en ligne : par proposition sur `main`, selon la règle choisie dans Pono.
