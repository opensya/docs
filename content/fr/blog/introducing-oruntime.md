---
index: K8mR4vN2pL7xQ9wB
locale: fr
title: "ORuntime : un même code, plusieurs environnements JavaScript"
subtitle: "Développer au-delà des particularités de chaque environnement d’exécution."
description: "Nous publions la première version d’ORuntime, une bibliothèque open source qui simplifie le développement de logiciels destinés à plusieurs environnements d’exécution JavaScript."
author: "Mamadou DIA"
date: "12/08/2026 10:32"
category: "news"
cover: /images/introducing-oruntime/blog.png
meta:
  title: "Présentation d’ORuntime — Opensya"
  description: "Découvrez ORuntime, une bibliothèque JavaScript open source conçue pour réduire la complexité liée aux différences entre les environnements d’exécution."
---

Nous publions la première version d’ORuntime, une bibliothèque open source qui simplifie le développement de logiciels destinés à plusieurs environnements d’exécution JavaScript.

JavaScript ne se limite plus à Node.js et au navigateur. Bun, Deno et les environnements Edge offrent de nouvelles possibilités aux développeurs, avec des modèles d’exécution, des performances et des usages différents.

Cette diversité est une richesse pour l’écosystème JavaScript. Elle soulève cependant une question pour ceux qui développent des bibliothèques, des frameworks ou des outils de développement : comment tirer parti de ces environnements sans multiplier les implémentations d’un même code ?

C’est à cette question qu’ORuntime apporte une réponse.

## Écrire du code qui ne dépend pas de son environnement

Prenons un besoin simple : accéder à une variable d’environnement.

Avec Node.js, on utilise `process.env`. Avec Deno, on dispose de `Deno.env`. Dans un navigateur, ces interfaces n’existent pas.

Ces différences sont légitimes. Chaque environnement répond à des besoins spécifiques. Mais lorsqu’on développe une bibliothèque destinée à être utilisée dans plusieurs environnements, leur gestion devient une responsabilité supplémentaire.

Et cela ne concerne pas uniquement les variables d’environnement. On retrouve cette problématique dans la récupération des arguments d’une commande, la gestion des permissions, la détection des API disponibles ou encore le traitement des erreurs.

ORuntime propose une interface commune pour certaines de ces opérations, tout en respectant les particularités de chaque environnement.

```typescript
import { createRuntimeAdapter } from "oruntime";

const runtime = createRuntimeAdapter();

console.log(runtime.name);
console.log(runtime.version);
console.log(runtime.getEnv("NODE_ENV"));
console.log(runtime.argv());
```

Le code reste le même. ORuntime adapte son comportement à l’environnement dans lequel il s’exécute.

## Connaître les capacités plutôt que supposer leur disponibilité

Identifier un environnement d’exécution ne suffit pas toujours à déterminer ce qu’il permet de faire.

Deux environnements peuvent partager certaines API sans offrir les mêmes capacités. Une API peut également être présente sans que le programme dispose des permissions nécessaires pour l’utiliser.

ORuntime permet d’interroger les capacités disponibles.

```typescript
import { createRuntimeAdapter } from "oruntime";

const runtime = createRuntimeAdapter();

if (runtime.capabilities.fileSystem) {
  // Utiliser une fonctionnalité nécessitant un système de fichiers.
}

if (runtime.capabilities.fetch) {
  // Effectuer une requête HTTP.
}
```

Cette approche permet de concevoir des logiciels qui adaptent leur comportement à leur environnement, plutôt que de multiplier les conditions spécifiques à Node.js, Bun ou Deno.

## Ce que propose cette première version

ORuntime fournit un ensemble de fonctionnalités ciblées.

::card-group
  ::card
  ---
  title: Détection des environnements
  icon: i-lucide-cpu
  ---
  Identifier l’environnement d’exécution JavaScript utilisé.
  ::

  ::card
  ---
  title: Détection des capacités
  icon: i-lucide-scan
  ---
  Identifier les fonctionnalités disponibles dans l’environnement d’exécution.
  ::

  ::card
  ---
  title: Adaptateur universel
  icon: i-lucide-plug
  ---
  Accéder aux variables d’environnement, aux arguments de commande et au répertoire de travail à travers une interface commune.
  ::

  ::card
  ---
  title: Requêtes HTTP
  icon: i-lucide-globe
  ---
  Utiliser Fetch avec une gestion cohérente des délais d’expiration, des annulations et des erreurs.
  ::

  ::card
  ---
  title: Gestion du temps
  icon: i-lucide-timer
  ---
  Disposer d’utilitaires pour les délais et les opérations asynchrones.
  ::

  ::card
  ---
  title: Manipulation des URL
  icon: i-lucide-link
  ---
  Construire et modifier des URL sans altérer les objets d’origine.
  ::

  ::card
  ---
  title: Normalisation des erreurs
  icon: i-lucide-shield-alert
  ---
  Traiter les erreurs à travers un modèle commun, indépendamment du runtime.
  ::
::

### Environnements pris en charge

| Environnement | Détection | Adaptateur |
| --- | --- | --- |
| Node.js | Oui | Oui |
| Bun | Oui | Oui |
| Deno | Oui | Oui |
| Cloudflare Workers | Oui | Limité |
| Navigateur | Oui | Limité |

::note
Les fonctionnalités disponibles dépendent des capacités et des restrictions propres à chaque environnement. ORuntime ne cherche pas à reproduire les API natives lorsqu’elles ne sont pas disponibles.
::

## Abstraire uniquement ce qui mérite de l’être

ORuntime n’a pas vocation à devenir une couche d’abstraction complète au-dessus de JavaScript.

Nous ne cherchons pas à remplacer les API natives, à créer un nouveau runtime ou à reproduire les fonctionnalités de bibliothèques spécialisées dans les serveurs HTTP, le stockage ou les WebSockets.

Lorsque des standards communs existent, nous privilégions leur utilisation. Lorsque des différences introduisent une complexité supplémentaire pour le développeur, ORuntime cherche à la réduire.

La bibliothèque doit rester simple, ciblée et facile à intégrer.

## Un projet qui s’inscrit dans la démarche d’Opensya

Chez Opensya, nous développons des projets open source avec une idée simple : ce qu’on construit pour une application doit pouvoir servir ailleurs.

ORuntime s’inscrit pleinement dans cette démarche.

Plutôt que de résoudre les problématiques de compatibilité entre environnements séparément dans chaque projet, nous choisissons d’en faire une bibliothèque indépendante, que chacun peut utiliser dans ses propres développements.

Qu’il s’agisse de construire un framework, une bibliothèque, un outil en ligne de commande ou une application, le choix d’un environnement d’exécution ne devrait pas imposer des contraintes inutiles à la conception du logiciel.

## Commencer avec ORuntime

ORuntime est distribué au format ESM, sous licence ISC.

### Installation

::code-group

```bash [pnpm]
pnpm add oruntime
```

```bash [yarn]
yarn add oruntime
```

```bash [npm]
npm install oruntime
```

```bash [bun]
bun add oruntime
```

```bash [deno]
deno add npm:oruntime
```

::

### Première utilisation

Voici comment effectuer une requête HTTP avec un délai d’expiration de cinq secondes.

```typescript
import { fetchJSON } from "oruntime";

interface User {
  id: string;
  name: string;
}

const user = await fetchJSON<User>(
  "https://example.com/api/user",
  {
    timeout: 5_000,
  },
);

console.log(user);
```

## Et maintenant ?

Cette première version pose les fondations du projet. Son évolution sera guidée par les besoins concrets rencontrés dans les projets qui l’utilisent, sans chercher à couvrir toutes les différences entre les environnements JavaScript.

Le code source est ouvert. Les contributions, les retours d’expérience et les propositions d’amélioration sont les bienvenus.

Plusieurs environnements d’exécution, davantage de possibilités, moins de contraintes pour le code que nous écrivons.

::card
---
title: Découvrir ORuntime
icon: i-simple-icons-github
to: https://github.com/opensya/oruntime
target: _blank
---
Consultez le code source, découvrez les fonctionnalités et participez à l’évolution du projet.
::
