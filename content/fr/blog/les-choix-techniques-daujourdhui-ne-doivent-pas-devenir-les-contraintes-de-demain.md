---
index: R7mK2vN9pL4xQ8wB
locale: fr
title: "Les choix techniques d’aujourd’hui ne doivent pas devenir les contraintes de demain"
subtitle: "Construire aujourd’hui sans fermer les portes de demain."
description: "Comment préserver la capacité d’évolution de ses logiciels, maîtriser ses dépendances et protéger la valeur de ses investissements techniques."
author: "Mamadou DIA"
date: "12/12/2026 13:48"
category: "inside"
cover: "/images/technical-choice-linkedin.png"
seo:
  title: "Les choix techniques d’aujourd’hui et les besoins de demain — Opensya"
  description: "Une réflexion sur la réversibilité des décisions techniques, la flexibilité architecturale et la pérennité des logiciels."
---

Lorsqu’une équipe commence à développer une application, elle prend des décisions en fonction de ce qu’elle connaît : les besoins du moment, les compétences dont elle dispose, les délais à respecter et les ressources disponibles.

Elle choisit un langage, un framework, une base de données, un fournisseur d’infrastructure et une manière d’organiser son code. Ces décisions sont souvent pertinentes au moment où elles sont prises.

Mais une application n’évolue pas dans un environnement figé. Les besoins changent, les usages se diversifient, les équipes grandissent et les technologies évoluent. Certaines décisions qui facilitaient le développement hier peuvent alors devenir des obstacles.

La qualité d’un choix technique ne se mesure donc pas uniquement à sa capacité à répondre à un besoin immédiat. Elle se mesure aussi à la liberté qu’il nous laisse lorsque ce besoin évolue.

## Un bon choix technique peut devenir une mauvaise contrainte

Imaginons une entreprise qui développe une application de gestion des ressources humaines.

Dans un premier temps, elle souhaite simplement permettre à ses collaborateurs de soumettre des demandes de congés. L’équipe choisit un framework, une base de données relationnelle et développe les fonctionnalités nécessaires. L’application fonctionne et répond parfaitement aux attentes.

Quelques années plus tard, l’entreprise souhaite intégrer cette gestion des congés dans d’autres applications, automatiser certaines opérations et proposer de nouveaux moyens d’accès à ses collaborateurs.

Elle ne souhaite pas changer ses règles de gestion. Elle souhaite simplement les exploiter autrement.

Pourtant, si ces règles ont été directement intégrées aux contrôleurs HTTP, aux composants d’interface ou aux mécanismes propres à la base de données, leur réutilisation devient difficile.

L’entreprise se retrouve alors devant un choix qu’elle n’aurait pas dû avoir à faire : renoncer à certaines évolutions ou réécrire une partie de ce qui fonctionne déjà.

Le problème n’est pas le framework choisi initialement. Le problème réside dans la manière dont ce choix a été intégré à la conception du logiciel.

**Une technologie choisie pour répondre à un besoin ne devrait pas déterminer toutes les manières dont ce besoin pourra être satisfait à l’avenir.**

## Nous ne pouvons pas prévoir demain, mais nous pouvons nous y préparer

Concevoir un logiciel évolutif ne signifie pas anticiper toutes ses fonctionnalités futures.

Il serait contre-productif de construire aujourd’hui des mécanismes complexes pour répondre à des besoins hypothétiques. Cela augmenterait les coûts de développement, rendrait le code plus difficile à comprendre et retarderait la livraison de fonctionnalités réellement attendues.

En revanche, nous pouvons identifier les éléments susceptibles d’évoluer indépendamment les uns des autres.

Une règle de calcul des congés n’évolue pas nécessairement au même rythme qu’une interface utilisateur. Un mécanisme de validation des données ne dépend pas nécessairement du protocole utilisé pour les transmettre. Une politique d’autorisation ne devrait pas être remise en question chaque fois qu’une nouvelle application rejoint un système.

Ces distinctions sont importantes, car elles permettent de préparer l’évolution d’un logiciel sans avoir à prédire sa destination.

Il ne s’agit pas de construire aujourd’hui ce dont nous aurons besoin demain, mais de construire aujourd’hui de manière à pouvoir répondre aux besoins de demain.

## Toutes les décisions techniques n’ont pas le même poids

Certaines décisions sont relativement faciles à remettre en question. D’autres engagent durablement l’organisation du logiciel et les investissements de l’entreprise.

Changer une bibliothèque de formatage de dates n’a généralement pas les mêmes conséquences que remplacer un système de gestion des identités profondément intégré à plusieurs applications.

Avant de prendre une décision technique structurante, il est utile de se poser quelques questions.

| Question | Ce qu’elle permet d’évaluer |
| --- | --- |
| Que faudrait-il modifier si cette technologie devait être remplacée ? | Le coût de réversibilité. |
| Les fonctionnalités développées peuvent-elles être utilisées ailleurs ? | La capacité de réutilisation. |
| Pouvons-nous récupérer et exploiter nos données indépendamment de cette solution ? | La maîtrise des données. |
| Une nouvelle application pourra-t-elle utiliser les fonctionnalités existantes ? | La capacité d’intégration. |
| Pouvons-nous faire évoluer une partie du système sans affecter les autres ? | Le niveau de couplage. |
| L’équipe pourra-t-elle comprendre et maintenir cette solution dans plusieurs années ? | La pérennité du logiciel. |

Ces questions ne doivent pas nécessairement conduire à choisir une autre technologie. Elles doivent surtout nous aider à comprendre les conséquences de nos choix et à décider où placer les limites de nos dépendances.

Une dépendance assumée, dont les conséquences sont comprises, est souvent préférable à une indépendance artificielle qui complexifie inutilement le développement.

## Séparer ce qui constitue la valeur du logiciel de ce qui permet de l’exploiter

Un logiciel de gestion commerciale ne tire pas principalement sa valeur du framework avec lequel il a été développé. Sa valeur réside dans sa capacité à gérer les commandes, appliquer les règles tarifaires, suivre les paiements et accompagner les opérations de l’entreprise.

Le framework, la base de données et les interfaces sont indispensables pour rendre ces fonctionnalités accessibles. Mais ils ne constituent pas, à eux seuls, la connaissance métier accumulée au fil du développement.

Cette distinction permet de repenser la manière dont nous organisons nos logiciels.

::note
Le noyau métier conserve les règles essentielles du logiciel : règles de gestion, cas d’utilisation, modèles et invariants. Les interfaces et les infrastructures peuvent évoluer autour de lui, à travers des contrats explicites.
::

En isolant les règles métier des mécanismes techniques qui permettent de les exploiter, nous donnons à chaque partie du système la possibilité d’évoluer à son propre rythme.

Cette approche trouve notamment son expression dans l’architecture hexagonale, à travers les ports et les adaptateurs. Mais au-delà du modèle architectural, c’est avant tout une manière de protéger la valeur créée par le développement logiciel.

## Quatre situations dans lesquelles cette liberté devient déterminante

### 1. Passer d’une application à un écosystème d’applications

Une entreprise commence avec une seule application. Avec le temps, elle développe un espace client, un portail collaborateur, une application mobile et des outils internes.

Chacune de ces applications a besoin de gérer des identités, des permissions et des sessions.

Si le système d’authentification a été conçu exclusivement pour la première application, chaque nouveau projet risque de reproduire une partie du travail déjà réalisé.

En revanche, si la gestion des identités constitue une infrastructure indépendante, les nouvelles applications peuvent s’appuyer sur les mêmes fondations.

L'entreprise ne repart pas de zéro chaque fois qu'elle souhaite créer un nouveau service.

### 2. Faire évoluer les interfaces sans réécrire les fonctionnalités

Une entreprise peut commencer avec une interface web classique, puis introduire une application mobile, une interface conversationnelle ou des mécanismes d’automatisation.

Les moyens d’interagir avec le logiciel changent, mais les règles qui déterminent son comportement restent souvent les mêmes.

Une demande de congé doit respecter les mêmes conditions, qu’elle soit soumise depuis un formulaire web, une application mobile ou un assistant conversationnel.

Lorsque ces règles sont indépendantes des interfaces, introduire un nouveau moyen d’interaction devient un travail d’intégration plutôt qu’un travail de reconstruction.

### 3. Adapter son infrastructure à de nouvelles contraintes

Les besoins d’hébergement d’une entreprise peuvent évoluer pour des raisons économiques, réglementaires, opérationnelles ou de sécurité.

Elle peut souhaiter changer de fournisseur, héberger certaines données dans un environnement privé ou rapprocher ses services de leurs utilisateurs.

Lorsque les fonctionnalités essentielles reposent directement sur des services propriétaires, une telle transition peut nécessiter une réécriture importante.

À l’inverse, des frontières techniques clairement définies permettent de limiter les conséquences d’un changement d’infrastructure.

Cela ne rend pas une migration gratuite ou instantanée. Cela permet cependant d’en maîtriser davantage le périmètre.

### 4. Exploiter les technologies qui n’existent pas encore

Il y a quelques années, un développeur JavaScript côté serveur envisageait principalement Node.js. Aujourd’hui, Bun, Deno et les environnements Edge élargissent considérablement les possibilités.

Nous ne savons pas quels environnements, frameworks ou modèles d’exécution apparaîtront dans les prochaines années.

Mais nous pouvons éviter de rendre nos bibliothèques inutilement dépendantes des particularités d’un seul environnement.

Privilégier les standards communs, isoler les opérations spécifiques et définir des interfaces cohérentes sont autant de moyens de profiter des innovations futures sans abandonner systématiquement le travail passé.

## La flexibilité a un coût. L’absence de flexibilité aussi.

Il serait tentant de conclure que chaque dépendance doit être abstraite, chaque fonctionnalité isolée et chaque composant rendu interchangeable.

Ce serait une erreur.

La flexibilité n’est pas gratuite. Elle introduit des interfaces supplémentaires, des contrats à maintenir, des tests à écrire et parfois une complexité que le besoin initial ne justifie pas.

À l’inverse, l’absence de flexibilité peut entraîner des coûts de migration, des duplications de code, des régressions et des retards dans la mise en œuvre de nouvelles fonctionnalités.

Le véritable enjeu consiste à trouver un équilibre entre ces deux coûts.

::note
L’équilibre recherché se situe entre le coût des évolutions lié à un couplage fort et le coût des abstractions excessives. Il s’agit de rechercher un niveau de flexibilité adapté aux besoins du logiciel, plutôt que de maximiser systématiquement les abstractions.
::

Une bonne pratique consiste à concentrer les efforts de découplage sur les éléments qui représentent une valeur durable, qui sont difficiles à remplacer ou qui ont vocation à être partagés.

Il n’est pas nécessaire de rendre chaque bibliothèque interchangeable. Il est en revanche pertinent de protéger les règles métier d’une entreprise des particularités d’une bibliothèque.

**La meilleure architecture n’est pas celle qui offre le plus de possibilités, mais celle qui offre suffisamment de possibilités sans compromettre les besoins du présent.**

## Considérer le logiciel comme un investissement cumulatif

Chaque année, une entreprise investit dans le développement de ses logiciels.

Elle ne finance pas uniquement des lignes de code. Elle finance la compréhension de ses processus, la formalisation de ses règles, la résolution de problèmes complexes et l’expérience acquise par ses équipes.

Cette connaissance devrait s’accumuler.

Pourtant, lorsqu’une nouvelle application impose de réimplémenter des fonctionnalités existantes, ou lorsqu’un changement technologique oblige à reconstruire des règles métier déjà éprouvées, une partie de cet investissement perd de sa valeur.

Prenons l’exemple d’un système de validation de données. Une équipe définit des règles pour vérifier les informations saisies par ses utilisateurs.

Si ces règles sont exclusivement intégrées à une interface web, elles devront probablement être reproduites dans une API, une application mobile ou un système d’importation de fichiers.

Chaque duplication représente un coût supplémentaire. Elle introduit également le risque que ces différentes implémentations évoluent de manière incohérente.

En concevant ces règles comme une fonctionnalité indépendante et réutilisable, l’investissement initial peut bénéficier à plusieurs projets.

Le logiciel cesse alors d’être uniquement une succession de fonctionnalités livrées. Il devient un ensemble de connaissances et de capacités sur lesquelles l’entreprise peut continuer à construire.

## L’open source comme moyen de préserver ses possibilités

L’ouverture du code source apporte une dimension supplémentaire à cette réflexion.

Pouvoir consulter, comprendre, modifier et adapter les technologies sur lesquelles repose un logiciel permet de conserver davantage de possibilités lorsque les circonstances évoluent.

Mais l’open source ne garantit pas, à lui seul, l’indépendance technique.

Une application peut être construite exclusivement avec des technologies open source tout en étant fortement dépendante de leurs mécanismes internes. Remplacer l’une d’elles peut rester extrêmement coûteux.

L’ouverture du code et la qualité de l’architecture répondent donc à deux problématiques complémentaires.

La première donne accès à la technologie. La seconde détermine la manière dont nous pouvons la faire évoluer, l’intégrer ou la remplacer.

Ensemble, elles contribuent à donner aux équipes une meilleure maîtrise de leurs logiciels, de leurs données et de leurs investissements techniques.

Cette maîtrise ne signifie pas qu’une entreprise doit tout développer elle-même. Elle signifie qu’elle doit pouvoir choisir les dépendances qu’elle accepte, comprendre leurs implications et disposer de possibilités d’évolution raisonnables.

## Comment intégrer cette réflexion dans le travail quotidien ?

Il n’est pas nécessaire d’attendre une refonte complète pour améliorer la capacité d’évolution d’un logiciel.

Cette démarche peut commencer par des décisions très concrètes :

- **Identifier les règles métier** et éviter de les disperser dans les contrôleurs, les interfaces et les mécanismes de stockage.
- **Définir des contrats explicites** entre les fonctionnalités essentielles et leurs dépendances techniques.
- **Privilégier les standards ouverts** lorsqu’ils répondent correctement aux besoins.
- **Extraire les fonctionnalités réutilisables** lorsque leur utilisation dans plusieurs contextes devient pertinente.
- **Tester les comportements essentiels** indépendamment des infrastructures qui permettent de les exploiter.
- **Documenter les décisions structurantes**, leurs motivations, leurs limites et les conditions qui pourraient justifier leur révision.
- **Réévaluer régulièrement les dépendances**, sans confondre évolution technologique et nécessité de remplacement.

Ces pratiques ne demandent pas toutes des investissements importants. Elles nécessitent surtout de considérer les conséquences d’une décision au-delà de la fonctionnalité que l’on cherche à livrer.

## C’est dans cette perspective que nous construisons Opensya

Chez Opensya, nous développons des projets open source avec une idée simple : ce qu’on construit pour une application doit pouvoir servir ailleurs.

Nous cherchons à transformer des problématiques communes en fondations logicielles indépendantes, que les développeurs peuvent intégrer à leurs projets sans avoir à remettre en question l’ensemble de leurs choix techniques.

C’est cette réflexion qui guide notre travail sur la gestion des identités, la validation des données, les environnements d’exécution JavaScript et les outils de développement.

Notre ambition n’est pas de définir une manière unique de construire des logiciels. Elle est de fournir des fondations qui permettent aux équipes de construire selon leurs besoins, leurs contraintes et leurs propres décisions.

Une bibliothèque doit pouvoir apporter de la valeur sans imposer une architecture complète. Une infrastructure doit pouvoir servir plusieurs applications. Une fonctionnalité développée aujourd’hui doit, lorsque cela est pertinent, pouvoir être exploitée dans un contexte différent demain.

Nous ne cherchons pas à supprimer les choix techniques. Nous cherchons à préserver la capacité d’en faire de nouveaux.

## Construire aujourd’hui sans fermer les portes de demain

Nous ne pouvons pas savoir précisément ce que deviendront nos logiciels dans cinq ou dix ans.

Nous ne pouvons pas prévoir toutes les évolutions technologiques, les transformations des entreprises ou les nouvelles attentes des utilisateurs.

Mais nous pouvons décider de la manière dont nos logiciels seront capables d’y répondre.

Une décision technique n’a pas besoin d’être définitive pour être pertinente. Une technologie n’a pas besoin d’être éternelle pour constituer un excellent choix aujourd’hui.

Ce qui importe, c’est que la valeur créée à travers ces choix puisse leur survivre.

**Les technologies évoluent. Les besoins se transforment. Le travail accompli ne devrait pas systématiquement être remis en question pour autant.**

Construire pour durer, ce n’est pas construire quelque chose qui ne changera jamais. C’est construire quelque chose qui pourra changer sans perdre ce qui fait sa valeur.
