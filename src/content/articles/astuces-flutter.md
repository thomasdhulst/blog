---
title: "Un mois d’astuces Flutter: tout ce qu’il faut retenir"
description: "Découvrez les 23 meilleures astuces Flutter partagées en septembre. Un guide pratique pour optimiser vos projets et maîtriser Flutter."
date: 2025-01-15
tag: Flutter
notions: [widget, test, dart]
essayer: "Choisissez une de ces astuces et appliquez-la à un écran de votre projet."
canonical: "https://blog.ippon.fr/2025/01/15/flutter-tips/"
---

## 30 jours, 23 conseils pour dompter Flutter

Et si chaque jour pouvait transformer votre façon de coder ? En septembre, j’ai relevé un défi : partager un **tip Flutter par jour** sur [mon compte LinkedIn.](https://www.linkedin.com/in/thomas-d-hulst/?ref=blog.ippon.fr) L’objectif était d'aider les développeurs, qu’ils soient débutants ou confirmés, à optimiser leurs applications grâce à des astuces concrètes et accessibles. Résultat : un mois intense d’apprentissage collectif, ponctué de discussions enrichissantes et de partages d’expérience.

Cet article est plus qu’une simple compilation : c’est un guide structuré qui reprend tous les conseils que j'ai pu rassembler au fil des jours. Vous y trouverez des solutions pratiques pour des défis récurrents en développement Flutter, des exemples clairs, et quelques bonus pour aller plus loin, tout ça rassemblé dans des catégories précises. Mon objectif ? Vous aider à **gagner du temps**, à **éviter les pièges courants** et à **booster vos projets** Flutter.

Chaque jour, un nouveau sujet : widgets, gestion des données, performances, debugging… Autant de thèmes pensés pour répondre à vos besoins. Cet article est l’occasion de regrouper tout cela dans un format clair et complet, pour que vous puissiez y revenir à tout moment.

## Sommaire

### Widgets et UI

-   [Listview.builder](#optimisez-vos-listes-avec-listviewbuilder)
-   [Hero](#cr%C3%A9ez-des-animations-fluides-avec-hero)
-   [TreeView](#d%C3%A9couvrez-treeview-depuis-flutter-324)
-   [Erreurs récurrentes avec les images](#%C3%A9vitez-les-erreurs-courantes-avec-les-images-en-flutter)
-   [SelectableText](#rendre-le-texte-s%C3%A9lectionnable-avec-selectabletext)
-   [Découper tous les widgets](#d%C3%A9couper-tous-les-widgets-en-flutter)
-   [SystemChrome.setSystemUIOverlayStyle](#personnalisez-la-barre-de-statut-avec-systemchromesetsystemuioverlaystyle)
-   [L’importance des keys](#l%E2%80%99importance-des-keys-en-flutter)
-   [Semantics](#am%C3%A9liorez-l%E2%80%99accessibilit%C3%A9-avec-semantics)
-   [RepaintBoundary](#gagnez-en-performances-avec-repaintboundary)
-   [GestureDetector](#utilisez-gesturedetector-pour-des-interactions-personnalis%C3%A9es)
-   [FractionallySizedBox](#utilisez-fractionallysizedbox-pour-des-interfaces-r%C3%A9actives)

### Déboguage et tests

-   [mocktail](#simplifiez-vos-tests-avec-mocktail)
-   [Dart DevTools](#d%C3%A9boguez-efficacement-avec-dart-devtools)

### Nouveautés de Flutter/Dart

-   [Dart macro](#mettez-de-lordre-dans-votre-code-avec-les-macros-dart)
-   [Shorebird](#am%C3%A9liorez-vos-apps-avec-shorebird)

### Astuces de code Dart

-   [… spread operator](#simplifiez-votre-code-avec-l%E2%80%99op%C3%A9rateur-spread-operator)
-   [return switch](#%C3%A9crivez-des-conditions-plus-propres-avec-return-switch)
-   [Afficher plusieurs widgets avec une seule condition](#afficher-plusieurs-widgets-avec-une-seule-condition-en-flutter)
-   [Retourner plusieurs valeurs d'une fonction](#retourner-plusieurs-valeurs-dune-fonction-en-flutter)

### Gestion des opérations asynchrones

-   [Future.wait](#gagner-du-temps-sur-vos-op%C3%A9rations-asynchrones)
-   [Isolates](#multithreading-avec-isolates)

### Gestion des données et stockage

-   [flutter\_secure\_storage](#s%C3%A9curisez-vos-donn%C3%A9es-avec-fluttersecurestorage)

## Widgets et UI

Si Flutter brille, c’est bien grâce à sa puissance en matière de création d’interfaces fluides et réactives. Dans cette section, on passe en revue des widgets incontournables comme `ListView.builder` et `Hero`, ainsi que des astuces pour éviter des erreurs fréquentes (coucou les images mal optimisées !).

### Optimisez vos listes avec [`ListView.builder`](https://api.flutter.dev/flutter/widgets/ListView/ListView.builder.html?ref=blog.ippon.fr)

Lorsqu'il s'agit de gérer des listes longues dans une application Flutter, `ListView.builder` est votre meilleur allié. Contrairement à un `ListView` classique ou à une `Column` dans un `SingleChildScrollView`, `ListView.builder` crée les éléments de la liste **à la demande**, c’est-à-dire uniquement ceux visibles à l'écran. Cela permet d'économiser de la mémoire et d'améliorer les performances, surtout pour des listes infinies ou contenant un grand nombre d'éléments.

L’astuce est simple : définissez un nombre d’éléments potentiellement infini en utilisant `itemCount: null` et fournissez une fonction de construction pour chaque élément via `itemBuilder`. Vos utilisateurs bénéficieront d’une navigation fluide et sans accroc, même avec des milliers d'éléments !

Le `prototypeItem` dans un `ListView.builder` est un widget représentant un exemple d’élément dans la liste. Il sert à informer le système des dimensions des éléments à l’avance, ce qui optimise les calculs de défilement, surtout lorsque la liste est longue ou que la position de défilement change rapidement.

```dart
ListView.builder(
  itemCount: items.length,
  prototypeItem: IpponCard(label: items.first),
  itemBuilder: (BuildContext context, int index) => IpponCard(
    label: items[index],
  ),
)
```

### Créez des animations fluides avec [`Hero`](https://docs.flutter.dev/ui/animations/hero-animations?ref=blog.ippon.fr)

Le widget `Hero` de Flutter est parfait pour créer des transitions visuelles impressionnantes entre deux écrans. Il permet de faire voyager un widget d'un écran à l'autre de manière fluide, en créant une transition qui capte l'attention de l'utilisateur. Pour l’utiliser, il suffit d’identifier les deux widgets par la même `tag` et de laisser Flutter gérer l’animation.

Cela fonctionne particulièrement bien pour les éléments interactifs comme les images, les avatars, ou tout autre contenu qui nécessite une continuité visuelle. Toutefois, assurez-vous que le widget source et le widget destination partagent les mêmes dimensions et aspects pour éviter des effets indésirables.

[Voir la vidéo sur YouTube](https://www.youtube.com/watch?v=LWKENpwDKiM)

*Exemple Hero animation*

### Découvrez `TreeView` depuis Flutter 3.24

Avec Flutter 3.24, un nouveau widget fait son apparition : `TreeView`. Ce widget permet de représenter des données hiérarchiques sous forme d'arborescence, une fonctionnalité très attendue pour structurer des menus ou explorer des dossiers, par exemple. `TreeView` vous permet de créer des vues *collapsées*, où les utilisateurs peuvent explorer les différents niveaux en déroulant les branches.

C'est un excellent moyen de visualiser et d'interagir avec des données complexes dans une structure claire et intuitive. Vous pouvez facilement personnaliser les icônes, les styles de branches et les comportements de navigation pour adapter `TreeView` aux besoins spécifiques de votre application.

<video src="/blog/articles/astuces-flutter/01.mp4" controls muted loop playsinline preload="metadata" aria-label="Gif sur le nouveau TreeView"></video>

*Gif sur le nouveau TreeView*

### Évitez les erreurs courantes avec les images en Flutter

Pour garantir des performances optimales dans votre application Flutter, il est crucial de bien gérer les images. Commencez par réduire la taille des images utilisées en les redimensionnant pour correspondre aux dimensions de l’écran cible. Cela économise de la mémoire et améliore les performances globales. Pour les images de source distances, utilisez les paramètres `cacheWidth` et `cacheHeight` pour spécifier des tailles de décodage adaptées, ce qui optimise la gestion du cache.

```dart
Image.asset(
  ImageAssets.ipponLogo,
  height: 100,
  width: 300,
  color: Colors.white.withOpacity(0.5),
  colorBlendMode: BlendMode.modulate,
  cacheHeight: (100 * MediaQuery.of(context).devicePixelRatio).toInt(),
)
```

Préférez le format [WebP](https://www.adobe.com/fr/creativecloud/file-types/image/raster/webp-file.html?ref=blog.ippon.fr) pour réduire la taille des fichiers tout en maintenant une bonne qualité visuelle. Évitez d’utiliser le widget `Opacity` de manière excessive; si vous avez besoin de transparence, combinez des couleurs avec vos images pour limiter les calculs de rendu.

Pensez également à précacher vos images pour un affichage instantané, surtout pour celles qui sont fréquemment utilisées. Enfin, si votre application télécharge des images depuis le réseau, utilisez une bibliothèque comme [`cached_network_image`](https://pub.dev/packages/cached_network_image?ref=blog.ippon.fr) pour les mettre en cache localement, évitant ainsi de les recharger à chaque ouverture. En suivant ces bonnes pratiques, votre application Flutter sera plus fluide et réactive. 

### Rendre le texte sélectionnable avec [`SelectableText`](https://api.flutter.dev/flutter/material/SelectableText-class.html?ref=blog.ippon.fr)

En Flutter, le widget `SelectableText` est votre allié pour rendre un texte sélectionnable par l'utilisateur. Par défaut, le texte affiché avec `Text` n'est pas sélectionnable, ce qui peut être un inconvénient si vous voulez offrir à vos utilisateurs la possibilité de copier-coller du contenu, comme des adresses email, des numéros de téléphone ou des citations.

![Image de texte sélectionné](./img/astuces-flutter/02.png)

*Image de texte sélectionné*

Avec `SelectableText`, vous activez la sélection du texte, permettant une interaction plus riche avec votre contenu. C’est une amélioration simple mais efficace pour enrichir l'expérience utilisateur, surtout dans des applications où le partage ou la réutilisation de texte est fréquent.

### Découper tous les widgets en Flutter

En Flutter, découper vos widgets en composants plus petits est une bonne pratique qui améliore la lisibilité et la maintenabilité de votre code. Plutôt que de créer de gros widgets avec beaucoup de logique, essayez de séparer chaque partie de l'interface en un widget spécifique. Cela permet de réutiliser du code et de rendre les tests plus faciles.

De plus, cette approche vous permet de mieux **isoler les responsabilités**. À chaque rebuild de composant, si un `setState` est utilisé dans un large composant, il va reconstruire l’entièreté du composant. Or si le widget est découpé, le `setState` va se concentrer seulement sur les parties plus précises du composant, on gagne forcément en performances. 

Chaque widget se concentre sur une tâche précise, rendant votre code plus clair et plus modulaire. Pensez à structurer vos widgets comme des blocs Lego que vous pouvez assembler pour construire une interface complexe, mais bien organisée.

### Personnalisez la barre de statut avec [`SystemChrome.setSystemUIOverlayStyle`](https://api.flutter.dev/flutter/services/SystemChrome/setSystemUIOverlayStyle.html?ref=blog.ippon.fr)

La barre de statut est un élément que vos utilisateurs voient en permanence, alors pourquoi ne pas la personnaliser pour qu'elle s'intègre parfaitement à votre design ? En Flutter, vous pouvez utiliser `SystemChrome.setSystemUIOverlayStyle` pour changer la couleur de fond, le contraste des icônes, et même masquer certaines parties de l’UI native.

```dart
void main() {
  SystemChrome.setSystemUIOverlayStyle(
    SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.light,
    )
  );
  runApp(const MyApp());
}
```

Cela permet de créer une expérience plus cohérente et immersive. Par exemple, si votre app a un thème sombre, vous pouvez ajuster la barre de statut pour qu’elle utilise une couleur de fond sombre et des icônes claires, et vice versa pour un thème clair. C’est une petite touche, mais elle peut grandement améliorer l’esthétique globale de votre application.

### L’importance des keys en Flutter

Les **keys** en Flutter sont souvent négligées, mais elles jouent un rôle crucial pour garantir que votre UI fonctionne comme prévu. Les **keys** sont utilisées par Flutter pour identifier de manière unique les widgets dans l’arbre de widgets, surtout lorsque ceux-ci changent dynamiquement. Sans **keys**, Flutter pourrait réutiliser ou mal interpréter les widgets lors des reconstructions, entraînant des comportements inattendus.

```dart
final List<String> items = ['Pomme', 'Banane', 'Orange'];

ListView.builder(
  itemCount: items.length,
  itemBuilder: (context, index) {
    return ListTile(
      key: ValueKey(items[index]), // La clé est la valeur de l'élément
      title: Text(items[index]),
    );
  },
)
```

Utilisez des **keys** explicites (comme [`ValueKey`](https://api.flutter.dev/flutter/foundation/ValueKey-class.html?ref=blog.ippon.fr), [`UniqueKey`](https://api.flutter.dev/flutter/foundation/UniqueKey-class.html?ref=blog.ippon.fr)) dans les listes réordonnées ou les formulaires où les champs peuvent changer. Cela évite des bugs subtils et améliore la stabilité de votre application, surtout dans des interfaces complexes où l'ordre ou le contenu des widgets peut varier.

### Améliorez l’accessibilité avec [`Semantics`](https://api.flutter.dev/flutter/widgets/Semantics-class.html?ref=blog.ippon.fr)

L'accessibilité est un aspect souvent sous-estimé du développement mobile, mais crucial pour toucher un public plus large. En Flutter, le widget `Semantics` vous permet d’ajouter des informations supplémentaires pour les technologies d’assistance comme les lecteurs d’écran. Ce widget décrit l’élément visuel pour les utilisateurs ayant des déficiences visuelles, auditives ou motrices.

Par exemple, vous pouvez ajouter une description personnalisée à un bouton ou indiquer l’importance d’un élément dans l’interface. En prenant le temps de bien implémenter `Semantics`, vous améliorez considérablement l'expérience utilisateur pour tout le monde, pas seulement pour ceux qui en ont besoin.

![Visualisation de la sémantique des widgets](./img/astuces-flutter/03.png)

*Visualisation de la sémantique des widgets*

### Gagnez en performances avec [`RepaintBoundary`](https://api.flutter.dev/flutter/widgets/RepaintBoundary-class.html?ref=blog.ippon.fr)

Lorsqu’il s’agit d’optimiser les performances de votre application Flutter, le widget `RepaintBoundary` est un outil indispensable. Ce widget isole une partie de l'interface pour limiter les reconstructions inutiles lors de changements d'état. Si une petite partie de l’interface change fréquemment, vous pouvez l’entourer d’un `RepaintBoundary` pour empêcher que tout le reste de l'interface soit redessiné.

Cela est particulièrement utile dans les scénarios avec des animations complexes, des images lourdes ou des composants qui bougent souvent. En encapsulant ces éléments, vous réduisez la charge de travail du GPU, ce qui se traduit par une expérience plus fluide pour l’utilisateur.

[Voir la vidéo sur YouTube](https://www.youtube.com/watch?v=cVAGLDuc2xE)

*Présentation du widget par Flutter*

### Utilisez [`GestureDetector`](https://api.flutter.dev/flutter/widgets/GestureDetector-class.html?ref=blog.ippon.fr) pour des interactions personnalisées

Le widget `GestureDetector` en Flutter vous permet d’ajouter des interactions utilisateur personnalisées, comme des tapotements, des glissements, et des pressions longues, à n’importe quel widget. Vous pouvez même combiner plusieurs gestes pour créer des interactions complexes comme le zoom par pincement. `GestureDetector` est idéal pour ajouter des contrôles gestuels avancés qui enrichissent l’expérience utilisateur de votre application.

![Toutes les possibilités de gestes sur un appareil mobile](./img/astuces-flutter/04.png)

*Toutes les possibilités de gestes sur un appareil mobile*

### Utilisez [`FractionallySizedBox`](https://api.flutter.dev/flutter/widgets/FractionallySizedBox-class.html?ref=blog.ippon.fr) pour des interfaces réactives

Le widget `FractionallySizedBox` est souvent sous-estimé, mais il est incroyablement utile pour créer des applications plus réactives avec Flutter. Ce widget vous permet de redimensionner un autre widget en fonction de l'espace disponible, ce qui le distingue de `MediaQuery` qui, lui, considère tout l'espace de l'appareil.

![Image représentant le FractionallySizedBox](./img/astuces-flutter/05.png)

*Image représentant le [`FractionallySizedBox`](https://api.flutter.dev/flutter/widgets/FractionallySizedBox-class.html?ref=blog.ippon.fr)*

Droit de la photo sur [cet article](https://juejin.cn/post/6844903638498803719?ref=blog.ippon.fr)

Par exemple, si vous souhaitez que votre widget Container occupe 50 % de la largeur et de la hauteur disponibles dans son parent, vous pouvez utiliser `FractionallySizedBox` comme suit :

```dart
FractionallySizedBox(
  widthFactor: 0.5,
  heightFactor: 0.5,
  child: Container(
    color: Colors.red,
  ),
)
```

L'avantage de `FractionallySizedBox` est qu'il vous permet de gérer efficacement l'espace libre, rendant ainsi vos interfaces plus adaptatives et fluides sur différents appareils et tailles d'écran. Un must pour toute application Flutter moderne et réactive !

Maintenant que vos interfaces sont au top, passons à quelque chose d’essentiel pour garantir leur stabilité : le déboguage et les tests.

## Déboguage et tests

Savoir développer, c’est bien. Savoir déboguer, c’est encore mieux. Pour éviter de transformer vos sessions de dev en casse-tête, Flutter offre des outils puissants comme [**Dart DevTools**](https://docs.flutter.dev/tools/devtools?ref=blog.ippon.fr). Couplés à des bibliothèques comme [`mocktail`](https://pub.dev/packages/mocktail?ref=blog.ippon.fr) pour simplifier vos tests unitaires, vous pouvez assurer la qualité de votre code sans perdre la tête. On va découvrir comment exploiter au maximum ces outils pour écrire du code propre et fiable.

### Simplifiez vos tests avec [`mocktail`](https://pub.dev/packages/mocktail?ref=blog.ippon.fr)

Les tests unitaires sont essentiels pour assurer la qualité de votre application, mais ils peuvent rapidement devenir complexes lorsque vous devez simuler des interactions avec des dépendances externes. C’est là que le package `mocktail` entre en jeu. Cet outil vous permet de créer des objets simulés (**mocks**) pour remplacer les dépendances réelles, vous permettant ainsi de tester votre logique métier de manière isolée.

```dart
import 'package:mocktail/mocktail.dart';

// Une classe chat
class Chat {
  String sound() => 'miaou !';
  bool likes(String food, {bool isHungry = false}) => false;
  final int lives = 9;
｝

// Une classe chat mock
class MockCat extends Mock implements Chat {}

void main() {
  // Crée une instance de Cat Mock
  final cat = MockCat();
  // Stub la méthode 'sound'. 
  when (() => cat.sound()).thenReturn('miaou');
  // Vérifie qu'aucune interaction n'a eu lieu. 
  verifyNever(() => cat.sound());
  // Interagit avec l'instance du chat mock.
  cat.sound();
  // Vérifie que l'interaction a eu lieu.
  verify(() => cat.sound()).called(1);
}
```

Avec `mocktail`, vous pouvez définir des comportements spécifiques pour vos **mocks**, vérifier que certaines méthodes ont été appelées, ou encore simuler des réponses variées. Cela simplifie non seulement l’écriture de vos tests, mais vous assure aussi que chaque partie de votre code fonctionne correctement, indépendamment des autres composants. 

### Déboguez efficacement avec [Dart DevTools](https://docs.flutter.dev/tools/devtools?ref=blog.ippon.fr)

Le débogage est une étape cruciale du développement, et Dart DevTools est l'outil parfait pour cela. Ce puissant ensemble d’outils vous permet de visualiser l’arbre des widgets, analyser les performances, inspecter les layouts, et bien plus encore. Avec **DevTools**, vous pouvez suivre l’exécution de votre application en temps réel, identifier les goulots d'étranglement et visualiser l'état des widgets.

Par exemple, si votre application rencontre des problèmes de performance, l'onglet **Performance** vous permettra d'analyser le temps de rendu et de comprendre où se trouvent les ralentissements. Dart DevTools vous aide à comprendre en profondeur ce qui se passe sous le capot, pour que vous puissiez optimiser et corriger les bugs plus rapidement et plus efficacement. 

![Utilisation du DevTools](./img/astuces-flutter/06.png)

*Utilisation du DevTools*

N’hésitez pas à regarder tous les onglets disponibles afin d’optimiser la qualité de votre application mobile tel que **Memory**, **Debugger**, **Logging**. Les extensions des packages peuvent aussi proposer des onglets dans le DevTools, utile pour vérifier vos providers si vous utilisez **Provider** comme gestion d’état !

Une fois votre code bien testé, il est temps de découvrir les nouveautés qui révolutionnent le développement Flutter. Allons jeter un œil aux innovations les plus récentes !

## Nouveautés de Flutter/Dart

Chaque nouvelle version de Flutter ou de Dart apporte son lot de fonctionnalités. Au mois de septembre, deux nouveautés se démarquent : les macros Dart, qui vous permettent d’automatiser certaines tâches répétitives, et Shorebird, une solution révolutionnaire pour le déploiement continu. Si vous êtes curieux de voir comment ces outils peuvent transformer vos projets, cette section est faite pour vous.

### Mettez de l'ordre dans votre code avec les macros Dart

⚠️

Cette partie n'est malheureusement plus d'actualité, l'équipe de Flutter a décidé d'abandonner l'idée, car ils n'arrivaient pas à optimiser l'implémentation.  
  
Source : [https://medium.com/dartlang/an-update-on-dart-macros-data-serialization-06d3037d4f12](https://medium.com/dartlang/an-update-on-dart-macros-data-serialization-06d3037d4f12?ref=blog.ippon.fr)

Les [macros Dart](https://dart.dev/language/macros?ref=blog.ippon.fr) sont une nouveauté puissante qui vous permet d’automatiser des tâches répétitives dans votre code. Plutôt que de répéter certaines logiques, vous pouvez définir des macros pour générer du code à la volée. C’est particulièrement utile pour des fonctionnalités comme la validation des champs, la gestion des erreurs ou l’ajout automatique de méthodes.

![Présentation du code généré par une macro](./img/astuces-flutter/07.jpg)

*Présentation du code généré par une macro*

Les macros vous permettent de gagner du temps et d'éviter les erreurs humaines en assurant la cohérence du code généré. Elles offrent aussi une manière élégante de garder votre code propre et maintenable en réduisant la duplication. Pensez à les intégrer dans vos futurs projets pour simplifier vos développements.

### Améliorez vos apps avec Shorebird

Shorebird est un nouvel outil qui se distingue par sa capacité à faciliter le déploiement continu de vos applications Flutter. Avec Shorebird, vous pouvez déployer des mises à jour de code directement sur l’appareil de l’utilisateur, sans nécessiter **une soumission de mise à jour** sur l’App Store ou Google Play. Créée par 3 piliers de la communauté de Flutter (notamment un des fondateurs et le créateur de BLoC), Shorebird reprend les principes de poussée de code comme Expo, CodePush.

[Visiter le site de la solution Shorebird](https://shorebird.dev/?ref=blog.ippon.fr)

Cette fonctionnalité est un atout majeur pour corriger rapidement des bugs ou tester de nouvelles fonctionnalités. Attention toutefois à bien gérer les compatibilités entre versions pour ne pas introduire de comportements indésirables chez vos utilisateurs finaux.

💡

Bien sûr; le code poussé doit respecter des conditions précises pour ne pas enfreindre les règles des stores

Après avoir exploré ces innovations, revenons aux fondamentaux avec des astuces Dart qui rendront votre code plus élégant et performant.

## Astuces de code Dart

Vous voulez un code plus concis, lisible et performant ? Cette section regroupe des astuces Dart qui feront toute la différence. On parle du *spread operator* pour manipuler des collections, du *return switch* pour des conditions plus claires, et d’astuces avancées comme afficher plusieurs widgets avec une seule condition. Bonus : découvrez comment retourner plusieurs valeurs dans une fonction sans perdre en lisibilité.

### Simplifiez votre code avec l’opérateur [... (spread operator)](https://dart.dev/language/collections?ref=blog.ippon.fr#spread-operators)

L'opérateur ... (spread operator) en Dart est un outil fantastique pour simplifier la manipulation des collections comme les listes ou les maps. Cet opérateur permet de décomposer les éléments d'une collection dans une nouvelle collection, ou de combiner plusieurs collections en une seule ligne.

Par exemple, vous pouvez combiner plusieurs listes en une seule ou ajouter conditionnellement des éléments à une collection. Cela rend votre code plus concis et plus lisible, tout en évitant les boucles ou les méthodes additionnelles pour manipuler vos collections.

```dart
const list1 = <String>['ippon', 'dart'];
const list2 = <String>['flutter', 'tips'];

// [ ippon, dart, flutter, tips ]
const list3 = <String>[...list1, ...list2];

// [ ippon, dart ]
const list4 = <String>[...listi, ...?null];
```

### Écrivez des conditions plus propres avec [`return switch`](https://dart.dev/language/branches?ref=blog.ippon.fr#switch-expressions)

Avec Dart, vous pouvez simplifier vos conditions complexes grâce à l'expression `return switch`. Plutôt que d'écrire des `if-else` imbriqués ou de longues chaînes de conditions, `return switch` vous permet de définir un comportement directement basé sur la valeur d'une expression.

Cela rend votre code plus lisible et plus maintenable. Par exemple, pour renvoyer une valeur en fonction de plusieurs cas possibles, `return switch` vous permet de condenser ce qui pourrait être une longue série de `if-else` en une structure claire et concise.

```dart
void main() {
  const dayOfWeek = 'Lundi';
  final dayNumber = switch (dayOfWeek) {
	'Lundi' => 1,
	'Mardi' => 2,
	'Mercredi' => 3,
	'Jeudi' => 4,
	'Vendredi' => 5,
	'Samedi' => 6,
	'Dimanche' => 7,
	_ => 10, //Valeur par défaut
  };
  print(dayNumber);
}
```

La syntaxe d'une **switch expression** diffère de celle d'une **switch statement**:

-   Les cas ne commencent pas par le mot-clé `case`
-   Le corps d'un cas est une expression unique au lieu d'une série d'instructions
-   Chaque cas doit avoir un corps ; il n'y a pas d'interruption implicite pour les cas vides
-   Les modèles de cas sont séparés de leur corps en utilisant `=>` au lieu de `:`
-   Les cas sont séparés par `,` (et un `,` de fin facultatif est autorisé).
-   Les cas par défaut peuvent utiliser que `_`, au lieu d'autoriser à la fois `default` et `_`

### Afficher plusieurs widgets avec une seule condition en Flutter

Lorsque vous travaillez avec Flutter, il n'est pas possible de regrouper plusieurs widgets sous une seule condition dans la méthode `build()` en utilisant simplement une condition `if`. Par exemple, dans le code suivant, seule la condition de `widget1()` est appliquée :

```dart
if (condition)
  widget1(), // La condition s'applique uniquement à widget1
widget2(),
```

Vous ne pouvez pas non plus les regrouper avec des accolades `{}` comme en JavaScript. La solution ? Utilisez des crochets `[]` et l'opérateur de propagation comme vu précédemment (`...`). Cela vous permet de regrouper plusieurs widgets sous une seule condition.

```dart
if (condition) ...[
  const widget1(),
  const widget2(),
]
```

Et si vous ne devez pas avoir deux fois le même widget, vous pouvez utiliser un ensemble dart grâce aux accolades !

```dart
if (condition) ...{
  const widget1(),
  const widget2(),
  // erreur à la compilation
  const widget1(),
}
```

### Retourner plusieurs valeurs d'une fonction en Flutter

Il est courant de retourner une seule valeur depuis une fonction, mais saviez-vous que vous pouvez aussi en retourner plusieurs simultanément ? En Flutter, il est possible de renvoyer plusieurs valeurs d'une fonction en les regroupant avec des parenthèses courbes et en ajustant le type de retour de la fonction.

Voici comment faire grâce aux [**record**](https://dart.dev/language/records?ref=blog.ippon.fr) :

```dart
(int, int, {int foo3, int foo4}) multipleReturns() {
  int foo1 = 2;
  int foo2 = 4;
  int foo3 = 6;
  int foo4 = 8;

  return (foo1, foo2, foo3: foo3, no4: foo4);
}
```

Dans cet exemple, la fonction `multipleReturns` renvoie quatre entiers : deux en tant qu'arguments positionnels et deux en tant qu'arguments nommés. Pour accéder à ces valeurs, vous pouvez utiliser le symbole `$` pour les arguments positionnels et les noms des arguments pour les nommés :

```dart
final temp = multipleReturns();
print(temp.$1);  // Accès au premier argument positionnel
print(temp.$2);  // Accès au second argument positionnel
print(temp.foo3); // Accès au premier argument nommé
print(temp.foo4); // Accès au second argument nommé
```

Une fois votre code bien affiné, passons à la gestion des tâches complexes avec des opérations asynchrones bien maîtrisées.

## Gestion des opérations asynchrones

Les applications modernes jonglent avec de nombreuses opérations simultanées : appels réseau, calculs lourds, ou chargement de données. Avec Flutter, vous avez des outils comme `Future.wait` et les `Isolates` pour gérer ces tâches efficacement sans bloquer l’interface utilisateur. Dans cette section, on vous montre comment optimiser vos tâches asynchrones pour offrir une expérience fluide à vos utilisateurs.

### Gagner du temps sur vos opérations asynchrones

En Flutter, la méthode [`Future.wait`](https://api.flutter.dev/flutter/dart-async/Future/wait.html?ref=blog.ippon.fr) est un outil puissant pour gérer plusieurs opérations asynchrones simultanément. Plutôt que d’attendre chaque opération une par une, vous pouvez les lancer toutes en même temps et n’attendre que leur achèvement global. Cela est particulièrement utile lorsque vous avez plusieurs appels réseau à faire ou des tâches complexes qui peuvent être **parallélisées**.

![Exemple de code pour l'utilisation de .wait](./img/astuces-flutter/08.png)

*Exemple de code pour l'utilisation de .wait*

L'utilisation de `Future.wait` permet de réduire les temps d'attente globaux et d'améliorer l'expérience utilisateur en rendant votre application plus réactive. Cependant, faites attention : si une seule future échoue, l’ensemble de l’appel à `Future.wait` échouera également. Gérez donc bien vos erreurs pour éviter les mauvaises surprises !

### Multithreading avec [Isolates](https://dart.dev/language/isolates?ref=blog.ippon.fr)

Dans Flutter, le multitâche est géré par le biais des **Isolates**, qui permettent d’exécuter des tâches en **parallèle** sans bloquer l’interface utilisateur. Contrairement aux threads classiques, les Isolates n'ont pas de mémoire partagée, ce qui les rend idéaux pour éviter les problèmes de **concurrence** et de **synchronisation**.

![Graphe pour la parallélisation des isolates](./img/astuces-flutter/09.png)

*Graphe pour la parallélisation des isolates*

Utilisez les Isolates pour décharger les tâches lourdes, comme le traitement d’images ou la manipulation de gros volumes de données, afin de maintenir une interface fluide et réactive. Cela permet à votre application de rester performante même lors de calculs intensifs.

Maintenant que vos tâches tournent en arrière-plan comme un charme, parlons d’un sujet crucial : la gestion sécurisée de vos données.

## Gestion des données et stockage

Protéger les données de vos utilisateurs n’est pas une option, c’est une obligation. Grâce à des outils comme `flutter_secure_storage`, vous pouvez facilement stocker des informations sensibles de manière sécurisée. Dans cette section, on explore les meilleures pratiques pour garantir que vos données restent confidentielles, tout en respectant les normes de sécurité.

### Sécurisez vos données avec [`flutter_secure_storage`](https://pub.dev/packages/flutter_secure_storage?ref=blog.ippon.fr)

Protéger les données sensibles dans votre application est primordial. Le package `flutter_secure_storage` vous permet de stocker des données de manière sécurisée, en les chiffrant sur l'appareil. Ce package utilise les capacités natives de chaque plateforme pour garantir que vos informations, telles que les tokens d'authentification ou les informations personnelles, restent protégées.

-   [Keychain](https://developer.apple.com/library/content/documentation/Security/Conceptual/keychainServConcepts/01introduction/introduction.html?ref=blog.ippon.fr#//apple_ref/doc/uid/TP30000897-CH203-TP1) est utilisé pour iOS
-   Le chiffrement AES est utilisé pour Android. La clé secrète AES est cryptée avec RSA et la clé RSA est stockée dans le **KeyStore**.
-   Avec la version 5.0.0, nous pouvons utiliser `EncryptedSharedPreferences` sur Android en l'activant dans les options Android.
-   [libsecret](https://wiki.gnome.org/Projects/Libsecret?ref=blog.ippon.fr) est utilisé pour Linux.

*KeyStore a été introduit dans Android 4.3 (API level 18). Le plugin ne fonctionnerait pas pour les versions antérieures.*

L’avantage de `flutter_secure_storage` est sa simplicité d’utilisation : quelques lignes de code suffisent pour lire et écrire des données chiffrées. C’est une solution idéale pour éviter les fuites de données sensibles, en particulier dans un contexte de conformité aux réglementations sur la protection des données. 

J’ai fait un article sur la gestion efficace des données au sein de nos applications avec Flutter

[Onboarding : créer une introduction intuitive avec Flutter](https://blog.ippon.fr/2024/03/04/onboarding-seamless-creer-une-introduction-intuitive-avec-flutter-et-shared_preferences/)

Avec vos données sécurisées, vous êtes prêt à créer des applications Flutter robustes et performantes.

## Conclusion

En un mois, nous avons exploré des dizaines de conseils pour maîtriser Flutter. Que ce soit pour optimiser vos interfaces (`ListView.builder`, `Hero`), améliorer les performances (`RepaintBoundary`), déboguer efficacement (Dart DevTools), ou sécuriser vos données (`flutter_secure_storage`), chaque astuce a été pensée pour répondre à des problématiques réelles rencontrées par les développeurs. Nous avons également plongé dans les nouveautés comme les macros Dart et Shorebird, tout en affinant notre code avec des astuces Dart élégantes et pratiques.

Ces conseils ne sont pas juste théoriques : ils sont faits pour être appliqués. Prenez un moment pour les intégrer dans vos projets actuels ou futurs. Vous verrez rapidement l’impact positif sur vos applications et sur votre productivité.

Et surtout, ne gardez pas ces connaissances pour vous ! Partagez vos retours d’expérience ou vos propres astuces dans les commentaires. Ensemble, on devient meilleurs.

Flutter évolue constamment, tout comme nos pratiques de développement. Ce mois de tips n’est qu’une étape dans ce voyage. Restez à l’écoute des nouveautés et continuez à apprendre et expérimenter. Qui sait, peut-être serez-vous à l’origine du prochain tip incontournable pour la communauté Flutter ?

Merci d’avoir suivi cette série, et rendez-vous sur [mon LinkedIn](https://www.linkedin.com/in/thomas-d-hulst/?ref=blog.ippon.fr) pour encore plus de partages et de découvertes!
