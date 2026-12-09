---
index: GLwW5LR4iMMpdpcL
locale: fr
title: "Comment Opensya a pris forme"
subtitle: "De Tarico et Worcable aux premières briques open source."
description: "L’histoire des problèmes rencontrés sur Tarico et Worcable, des premiers outils qui en sont nés et du choix qui a donné naissance à Opensya."
author: "Opensya"
date: "27/11/2027 10:30"
category: "inside"
meta:
  title: "Comment Opensya a pris forme — Inside Opensya"
  description: "Découvrez comment le travail sur Tarico et Worcable a conduit à la création de Runable, d’Epizod et d’Opensya."
---


**Une même règle de validation devait pouvoir servir dans plusieurs applications.** C’est le problème que Mamadou Dia cherchait à résoudre en développant le générateur de formulaires de Tarico. Une règle déjà écrite et testée dans un projet devait pouvoir être reprise dans un autre. Cette idée est devenue le point de départ d’Opensya.

## De Tarico à Worcable

Avec Worcable, un logiciel de recrutement open source, la question a pris une autre dimension. Mamadou voulait que d’autres développeurs puissent créer des extensions et que chaque équipe puisse installer celles dont elle avait besoin pour adapter le logiciel à sa façon de recruter.

Le projet avait commencé avec Nuxt. Le routage par fichiers et les conventions de chargement des données lui faisaient gagner du temps, mais le système d’extensions ne répondait pas aux besoins de Worcable. En intégrant Vue directement à NestJS, il retrouvait la liberté de choisir son serveur et devait recréer les conventions qui lui étaient utiles. De cet essai est né **Runable**, pensé pour retrouver ces conventions avec le serveur de son choix.

**Epizod** est né d’un besoin rencontré avec les formulaires. Quand les mêmes règles sont écrites deux fois, dans le navigateur et sur le serveur, chaque changement doit être reporté des deux côtés. Epizod permet de définir ces règles une seule fois et de les réutiliser là où les données doivent être validées.

## Ce que nous avons choisi de construire

En travaillant sur Worcable, Mamadou a compris qu’il y avait un chantier à part entière dans les outils dont le projet avait besoin. Bien conçus, ils pouvaient servir à Worcable et à des applications qui n’avaient rien à voir avec le recrutement.

C’est le travail que nous avons choisi de poursuivre avec Opensya. Nous construisons des briques open source qu’une équipe peut adopter séparément et intégrer aux outils qu’elle utilise déjà. Nous prenons le temps de définir ce qui relève de chaque brique et ce qui dépend de son environnement. **Quand une équipe change de base de données ou de framework, elle doit pouvoir conserver les règles qui font fonctionner son application.**

## Où nous en sommes

Les premières versions de Runable, Epizod, Persistence et Syt sont publiées sur npm et GitHub. Runable est en cours de refonte. Le code d’Authen, notre projet d’identité et d’authentification, est accessible sur GitHub.

Nous documentons dans **Inside Opensya** les choix qui guident ces projets, les difficultés rencontrées et les raisons pour lesquelles nous revenons parfois sur une première décision.

## Une entreprise née au Sénégal

Opensya est née au Sénégal. Nous sommes fiers que des outils conçus ici puissent servir à des équipes partout dans le monde. Leur valeur se mesure dans le travail qu’ils permettent d’accomplir. Si une équipe reprend une de nos briques pour résoudre un problème que nous n’avions pas prévu, c’est exactement le genre d’usage pour lequel nous l’avons conçue.

**Lire Inside Opensya**