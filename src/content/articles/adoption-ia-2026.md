---
title: "Fin 2026, où en est l’adoption de l’IA dans le développement logiciel ?"
description: "Usage, gain réel, review, qualité, coûts, corpus de sources de juillet à décembre 2026 sur l’adoption de l’IA dans le développement logiciel."
date: 2026-12-22
tag: IA
notions: [revue, coûts, test]
essayer: "Mesurez l’effet de l’IA jusqu’à la livraison dans votre équipe."
canonical: "https://blog.ippon.fr/2026/12/22/adoption-ia-developpement-logiciel-2026/"
---

Regardons en arrière pour cette fin d’année 2026 ! L’article repose sur un corpus de 50 sources publiées du 1er juillet au 18 décembre 2026, dont 38 sont citées. Il y a des enquêtes, rapports d’éditeurs, préprints universitaires, retours d’équipes et comptes rendus de conférences, parmi lesquels celui d’Ippon sur [Dev With AI 2026](https://blog.ippon.fr/2026/10/19/dev-with-ai-2026-conference/). Il décrit un état à une date et ne contient aucune projection.

Gardons tout de même la tête froide au moment de lire ces chiffres. Il y a une grande part des données qui repose sur du purement déclaratif, beaucoup de rapports proviennent d’éditeurs d’outils directement intéressés, et certaines études n’ont pu être consultées qu’à travers leurs résumés. Le détail des chiffres vous attend dans le tableau récapitulatif final.

## 1\. L’usage progresse de 21 à 23 points en six à douze mois, quelle que soit la définition

[GitHub](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/?ref=blog.ippon.fr) compte plus de 40 % des PR de septembre 2026 démarrées par un agent, contre 17 % en mars (données de la plateforme, détection partielle). [Sonar](https://www.sonarsource.com/blog/state-of-code-developer-survey-report-2027/?ref=blog.ippon.fr) relève 65 % du code commité généré ou fortement assisté, contre 42 % un an plus tôt (1 026 répondants, septembre 2026, déclaratif). L’[index Atlassian](https://www.atlassian.com/blog/company-news/introducing-the-atlassian-ai-sdlc-index?ref=blog.ippon.fr) donne 70 % du code mergé écrit par l’IA en octobre, contre 49 % en avril (227 entreprises, auto-déclaré).

Même si les définitions diffèrent, l’écart parcouru est pourtant proche avec au moins 23 points en six mois chez GitHub, 23 points en un an chez Sonar et 21 points en six mois chez Atlassian.

![Part de l'IA dans le code en début et fin de période : GitHub 17 à plus de 40 %, Atlassian 49 à 70 %, Sonar 42 à 65 %.](./img/adoption-ia-2026/01.png)

*Figure 1. Part de l’IA dans l’activité de code, en début et en fin de période. Les trois séries ne mesurent pas le même objet donc seul l’écart de points se compare.*

L’usage quotidien suit la même pente. [Stack Overflow](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/?ref=blog.ippon.fr) relève que 73 % des répondants qui utilisent des assistants ou des agents de code s’en servent chaque jour (plus de 30 000 répondants). [Temporal](https://temporal.io/reports/state-of-development-2026?ref=blog.ippon.fr) trouve 80,8 % d’usage au moins quotidien des agents, contre 47,3 % un an plus tôt, sur un panel de 554 ingénieurs qui en utilisent déjà. Dans un sondage de conférence de [LeadDev](https://leaddev.com/leadership/engineering-leaders-cant-prove-ai-is-paying-off?ref=blog.ippon.fr), 64 % des 165 participants, surtout des managers, disent que leur équipe s’appuie beaucoup ou très fortement sur l’IA. 

## 2\. Plus la mesure se rapproche de la livraison, plus le gain diminue

Au niveau du ressenti, [Atlassian](https://www.atlassian.com/teams/software-development/state-of-developer-experience-2026?ref=blog.ippon.fr) rapporte que 26 % des développeurs déclarent gagner au moins 10 heures par semaine grâce à l’IA, contre 68 % l’année précédente. [InfoQ](https://infoq.com/news/2026/10/atlassian-devex-2026?ref=blog.ippon.fr) précise que l’enquête 2026 compte 1 560 répondants, contre 3 500 en 2025, sans dates de terrain. Dans la même enquête, 87 % disent livrer plus vite. L’enquête de [CloudBees](https://www.generation-nt.com/communiques-presse/ai-coding-tools-speed-up-development-but-fail-to-cut-costs-it-2085007?ref=blog.ippon.fr), commandée par l’éditeur à 450 responsables IT du Royaume-Uni, de France et d’Allemagne en octobre 2026, va dans le même sens. En effet, 71 % constatent une accélération, et pour 34 % chaque heure gagnée à écrire du code demande au moins autant de temps de review, de test ou de correction.

Ici les deux enquêtes concordent. L’accélération est ressentie, et le gain net d’heures baisse quand la question devient plus précise. On peut supposer que le seuil de 10 heures, plus exigeant que la formule englobante indiquant de livrer plus vite, explique l’écart entre 87 % et 26 %.

![Développeurs gagnant 10 heures par semaine ou plus : 68 % en 2025 (3 500 répondants), 26 % en 2026 (1 560).](./img/adoption-ia-2026/02.png)

Au niveau des PR, les mesures dépendent du dispositif. Quand une même organisation est suivie avant et après l’adoption, le gain reste modeste avec environ 6 % chez [incident.io](https://blog.pragmaticengineer.com/the-pulse-details-of-incident-ios-ai-spend/?ref=blog.ippon.fr) (10,1 puis 10,7 PR médianes par ingénieur et par semaine, d’octobre 2024 à octobre 2026), environ 12 % dans l’étude de [He et coauteurs](https://arxiv.org/abs/2607.01904?ref=blog.ippon.fr) (802 développeurs d’un éditeur de logiciels B2B, janvier 2024 à avril 2026, résumé lu seul), et environ 24 % chez les adoptants des agents en ligne de commande de [Microsoft](https://arxiv.org/abs/2607.01418?ref=blog.ippon.fr) (quatre mois, début 2026, résumé lu seul). [DX](https://getdx.com/uploads/state-of-ai-impact-in-engineering-q3-report.pdf?ref=blog.ippon.fr) mesure un débit médian passé de 1,43 à 2,51 PR par développeur et par semaine entre le T4 2025 et le T3 2026, soit +75,5 % (plus de 500 entreprises, échantillon qui penche vers les organisations qui mesurent leur productivité). [Jellyfish](https://jellyfish.co/?p=36195&ref=blog.ippon.fr) compare 1,39 PR dans les entreprises où personne n’utilise l’outil trois jours par semaine à 2,68 dans celles où tous l’utilisent (7 638 semaines-entreprise, juin à août 2026, corrélation).

Au niveau de la livraison, [Octopus Deploy](https://thenewstack.io/deployment-throughput-shows-where-ai-coding-gains-stall/?ref=blog.ippon.fr) mesure sur 2 406 organisations un débit de déploiements de 1,1 fois le niveau de novembre 2025 pour 95,8 % d’entre elles, et de 3,5 fois pour 2,1 % (51 organisations, sans groupe témoin).

![Ressenti de 71 à 87 % (Atlassian, CloudBees), gain de PR de +6 à +93 % selon la source, déploiements à environ +10 % (Octopus Deploy).](./img/adoption-ia-2026/03.png)

*Figure 2. Du ressenti aux déploiements. Haut : part des répondants (Atlassian, 1 560 répondants ; CloudBees, 450 responsables, octobre 2026). Bas : variation du débit selon la source. Un cercle plein est une évolution, un cercle creux une comparaison entre entreprises (Jellyfish, corrélation), un triangle une valeur hors échelle. Les populations et les dispositifs diffèrent d’une ligne à l’autre.*

Le fait de recouper dessine une échelle où le ressenti est le plus élevé, les PR par développeur suivent, et les déploiements restent à environ +10 % pour la grande majorité. Selon toute vraisemblance, les échantillons d’entreprises qui mesurent leur productivité sont aussi celles qui ont adopté l’IA le plus tôt, ce qui gonfle les écarts de DX et de Jellyfish. DX reconnaît d'ailleurs ce biais d’échantillon.

## 3\. Le goulot s’est déplacé vers la review, et deux réponses s’opposent

Le délai médian avant la première review atteint 82 minutes quand l’IA écrit 80 % du code ou plus, contre 40 minutes quand elle en écrit 20 à 40 % (DX, T3 2026, plus de 500 entreprises, corrélation). DX présente la review comme un goulot probable, hypothèse non démontrée. Comme dans un *pipeline*, accélérer la première étape allonge la file devant l’étape la plus lente.

![Délai médian avant la première revue : 40 minutes avec 20 à 40 % de code IA, 82 minutes à partir de 80 %.](./img/adoption-ia-2026/04.png)

Trois sources décrivent la même mécanique. Les PR grossissent et leur taille médiane passe de 68 à 122 lignes modifiées entre juin 2025 et juin 2026 dans la cohorte de [Greptile](https://www.greptile.com/reports/state-of-ai-coding?ref=blog.ippon.fr) (+79 %, dépôts de clients d’un éditeur), les PR assistées par IA comptent 137 lignes en moyenne contre 84 chez [Mergify](https://mergify.com/blog/state-of-merge-queues-2026?ref=blog.ippon.fr) (environ 153 000 *merge*, 90 jours), et incident.io passe de 22 à 111 lignes médianes selon le billet de Pragmatic Engineer (lu par résumé). Elles sont aussi plus nombreuses. En effet, chez Bonterra, relaie [IEEE Spectrum](https://spectrum.ieee.org/ai-code-review-software-engineers?ref=blog.ippon.fr) d’après sa directrice technique, le volume entrant en *review* est multiplié par dix et les délais de *review* par trois (chiffres rapportés par un journaliste). L’étude de He et coauteurs note pour sa part que la charge par relecteur double.

La première réponse consiste à réduire la *review*. [Faros](https://www.faros.ai/blog/ai-speed-trap-takeaways?ref=blog.ippon.fr) mesure +76,3 % de PR mergées sans review sur douze mois (22 000 développeurs, 4 000 équipes très utilisatrices, base de comparaison non précisée). Chez incident.io, la part de PR livrées sans relecteur humain passe de 12 % à 43 %, période non précisée. Dans l’enquête de [Wu et coauteurs](https://arxiv.org/abs/2611.10058?ref=blog.ippon.fr) (203 réponses retenues, août et septembre 2026), 52 % déclarent relire soigneusement la plupart du code généré, 61 % de ceux-là approuvent pourtant souvent au moins un type d’action d’agent sans examen attentif, et 20 % seulement journalisent ou auditent les actions des agents.

La seconde réponse consiste à la rétablir. Sur 2 860 dépôts publics, [Agarwal et coauteurs](https://www.alphaxiv.org/abs/2607.07980?ref=blog.ippon.fr) observent que la part des PR d’agents *mergées* sans review humaine, supérieure à 50 % en milieu de fenêtre (2025), tombe à environ 12 % début 2026, pour environ 14 % chez les PR humaines. Comme dit dans notre compte rendu, Brevo garde une review humaine systématique.

Faros et Agarwal vont en sens inverse. On peut poser comme hypothèse que l’écart tient à la population (équipes d’entreprises très utilisatrices contre dépôts publics) ainsi qu’à la période (douze mois jusqu’à l’automne 2026 contre mi-2025 à février 2026), si bien que les deux conclusions ne se comparent pas directement.

Le prix de la première réponse apparaît chez [Xia et Miller](https://arxiv.org/abs/2607.09902?ref=blog.ippon.fr) : sur 182 dépôts open source, chaque hausse de 10 points du taux de *merge* sans *review* est associée à une hausse d’environ 6 % de la charge de maintenance du code agentique. Les PR plus grosses, plus nombreuses et *mergées* plus souvent sans *review* forment une chaîne cohérente dont le dernier maillon se paie en maintenance.

![PR plus grosses, plus nombreuses, revue plus longue, puis deux réponses : réduire la revue (coût de maintenance) ou la rétablir.](./img/adoption-ia-2026/05.png)

*Figure 3. De l’écriture à la maintenance, la chaîne qui ressort de dix sources*

## 4\. Le code IA passe la CI, ses défauts se lisent plus loin

Sur la qualité, les chiffres semblent se contredire. Mergify compte 1,9 % de PR assistées par IA qui cassent la branche principale, contre 4,4 % pour les autres. [Kraishan](https://arxiv.org/abs/2609.17598?ref=blog.ippon.fr) trouve 2,9 % de PR d’agents avec un motif de sécurité, contre 4,6 % pour les PR humaines (37 623 PR, du 24 décembre 2024 au 30 juillet 2025). [Sakib et coauteurs](https://arxiv.org/abs/2607.12428?ref=blog.ippon.fr) relèvent au contraire 38,9 % de PR d’agents avec une “mauvaise pratique de sécurité” (4 022 PR), et 81,1 % des identifiants codés en dur non détectés avant intégration.

D’autres articles mesurent plus loin dans le cycle. [Honeycomb](https://www.honeycomb.io/blog/30-70-prs-day-how-we-managed-not-wreck-systems?ref=blog.ippon.fr) enregistre 32 puis 53 incidents aux deux premiers trimestres 2026, soit 1,7 puis 2,9 fois sa référence de 2024 (auto-déclaré, causalité non isolée). [Tessl](https://tessl.io/blog/we-measured-what-agents-are-doing-to-our-code?ref=blog.ippon.fr) mesure, sur cinq bases de code internes, 51 à 54 % de la complexité du backend dans des fonctions déjà jugées trop complexes, et un coût environ deux fois plus élevé pour les changements qui touchent ces fonctions (éditeur, septembre à octobre 2026). Dans l’index Atlassian, la survie du code IA dans les commits passe de 79,9 % en avril à 58,9 % en septembre, puis 68,2 % en octobre. [Veracode](https://www.veracode.com/?p=31883&ref=blog.ippon.fr) relève un taux moyen de réussite sécurité de 56 % sur les modèles testés, soit environ 44 % de tâches de génération qui introduisent une vulnérabilité à risque.

![Casse de la branche principale : 1,9 % pour les PR assistées contre 4,4 %, face aux défauts que la CI ne couvre pas.](./img/adoption-ia-2026/06.png)

*Figure 4. Ce que mesurent les retours du merge à l’exploitation*

Les séries se départagent selon ce que chacune mesure. La casse de la branche principale, que la CI détecte, ne se dégrade pas dans les PR assistées. Les secrets exposés, les incidents en production, la concentration de complexité et la survie du code se dégradent dans des zones que la CI ne couvre pas. L’image est celle d’une suite de tests au vert sur une base qui accumule de la dette technique. On peut faire l'hypothèse que le code IA franchit les contrôles automatiques aussi bien que le code humain, et que ses défauts relèvent plutôt de la maintenance, de la sécurité des secrets et de l’exploitation. Côté perception, 46 % des responsables interrogés par CloudBees estiment que l’IA a augmenté la part de code de mauvaise qualité, contre 32 % qui la jugent réduite.

## 5\. La review par IA et les fichiers de contexte se répandent plus vite que leur preuve

La review assistée par IA donne deux images très différentes. Dans l’expérience de l’[ENISA et du CERT-EU](https://www.dirittobancario.it/wp-content/uploads/2026/11/Report-ENISA-12-November-2026_compressed.pdf?ref=blog.ippon.fr) sur 27 bases de code de l’Union, 95 % des 88 constats évalués par les mainteneurs sont de vrais positifs sur 220 problèmes remontés ; 60 % des constats n’étaient pas évalués, le taux global reste donc inconnu. À l’inverse, [Lin et coauteurs](https://arxiv.org/abs/2607.03316?ref=blog.ippon.fr) observent, sur 31 073 retours de développeurs à des commentaires de CodeRabbit (10 191 PR, 239 dépôts publics), 36,4 % de reviews acceptées et 56,3 % de rejetées. [Thoughtworks](https://www.thoughtworks.com/insights/blog/machine-learning-and-ai/refactoring_the_engine_an_incremental_path_to_AI_assisted_delivery?ref=blog.ippon.fr) décrit une équipe qui a abandonné son agent de review, faute de gain de délai.

Les deux mesures portent sur des objets distincts, à savoir un constat jugé exact par un expert dans un audit dirigé et un commentaire accepté dans le workflow d’une PR. On peut supposer que les constats sont souvent justes, et que le tri qu’ils demandent à des humains explique que l’acceptation reste basse. L’ENISA recommande d’ailleurs une validation experte de la gravité avant tout signalement.

Les fichiers de contexte suivent un chemin proche. Dans l’étude de [Khatri](https://arxiv.org/abs/2607.27250?ref=blog.ippon.fr), Claude Code réussit 53,3 % des tâches sans fichier de contexte et 55,6 % avec, Codex 58,8 % et 56,9 % (15 à 17 tâches, 288 exécutions). L’auteur précise que le test ne détecte que des effets de l’ordre de 30 points. Pendant ce temps, Greptile relève un fichier CLAUDE.md dans 80 % des organisations qui utilisent un fichier de règles, [Vercel](https://vercel.com/blog/state-of-agent-skills?ref=blog.ippon.fr) compte un million de *skills* et près de 280 millions d’installations de janvier à août 2026, dont 62 % pour 375 d’entre eux, et [Hong et coauteurs](https://arxiv.org/abs/2607.01456?ref=blog.ippon.fr) trouvent plus de 99 % de fichiers SKILL.md avec au moins un défaut de conception. [Asana](https://asana.com/inside-asana/spec-driven-development?ref=blog.ippon.fr) mesure 38 % de PR de plus par semaine pour 7 ingénieurs sur quatre mois, avec un taux de revert de 1,2 % contre 1,66 %, mais constate que les specs gênent sur les petites modifications.

La pratique avance donc plus vite que la preuve. La seule expérience contrôlée ne mesure aucun effet moyen, et elle ne pourrait pas en voir un de moins de 30 points. Les usages recommandés, y compris par l’ENISA qui demande d’inscrire les attentes dans les règles du dépôt et les *skills*, reposent à ce stade sur des retours d’équipes.

## 6\. Les coûts sont mesurés, le retour ne l’est pas

Jellyfish estime que la dépense IA par utilisateur actif hebdomadaire de Cursor ou de Claude Code a été multipliée par environ 3 de mars à août 2026, de 37 $ à 115 $ par utilisateur et par semaine (coûts calculés aux tarifs catalogue). L’index Atlassian donne un coût de l’IA par unité de production multiplié par 4,5 entre avril et septembre (de 8,85 $ à 39,98 $, 488 entreprises), puis 29,11 $ en octobre, et DX relève +106 % de dépenses IA entre le T2 et le T3. Chez incident.io, la dépense atteint environ 2 700 $ par ingénieur et par mois, avec un pic à l’été puis une baisse après l’adoption d’un modèle moins cher. Pour 79,8 % des utilisateurs d’agents interrogés par Temporal, le coût en tokens ou en calcul limite leur usage.

Et oui, le retour reste déclaratif. Chez CloudBees, 44 % des responsables jugent la livraison moins chère, 28 % plus chère et 28 % inchangée, et 49 % citent la review de code comme le coût oublié du calcul de retour sur investissement. Le billet de Pragmatic Engineer qualifie de rudimentaire le calcul d’incident.io. Dans le sondage de LeadDev, Nathen Harvey constate que les dirigeants suivent surtout l’activité, alors qu’ils disent se soucier des résultats pour les clients.

![Coût de l'IA multiplié par 3,1 (Jellyfish), 4,5 (Atlassian) et 2,1 (DX) ; 44 % des responsables jugent la livraison moins chère.](./img/adoption-ia-2026/07.png)

*Figure 5. Coût et retour. Haut : multiple du niveau de départ. Bas : jugement de 450 responsables sur le coût de la livraison.*

En croisant les données, on voit que ce n'est pas équilibré. D’un côté, le coût se lit sur la facture et se multiplie par 3 à 4,5 selon la source, et de l’autre, le gain reste mesuré sur des indicateurs d’activité. La seule baisse expliquée par sa source, chez incident.io, vient d’un changement de modèle. On peut avancer l'hypothèse que le choix du modèle pèse fortement sur le budget.

## 7\. Les équipes et les politiques suivent moins vite que les outils

[GitLab](https://about.gitlab.com/fr-fr/blog/ai-accountability-report/?ref=blog.ippon.fr) (1 528 professionnels, enquête Harris Poll commandée par l’éditeur) rapporte que 80 % ont adopté les outils plus vite que leurs politiques, et que 41 % seulement disposent d’une politique formalisée complète. Wu et coauteurs trouvent 20 % de répondants qui auditent les actions des agents. Le sondage de LeadDev montre que 53 % des contributeurs individuels savent que leur équipe a engagé un changement lié à l’IA, contre 73 % des managers.

L'analyse de ces trois sources révèle une insuffisance dans la formalisation des politiques écrites, le suivi des actions ainsi que le partage d'information au sein de l'équipe.

Sur l’emploi, [KPMG et Numeum](https://kpmg.com/fr/fr/media/press-releases/2026/10/esn-ict-etude-ia-2026.html?ref=blog.ippon.fr) (près de 200 ESN et sociétés d’ingénierie, mai à juillet 2026) indiquent que 37 % déclarent des gains de productivité supérieurs à 20 % sur le *delivery* et que 62 % constatent déjà un impact sur leurs recrutements, sans détail dans le communiqué. Le baromètre de l’[Opiiec](https://www.journaldunet.com/intelligence-artificielle/1554865-7-des-entreprises-de-la-tech-ont-reduit-leurs-effectifs-a-cause-de-l-ia/?ref=blog.ippon.fr) donne 7 % d’entreprises qui déclarent avoir réduit leurs effectifs à cause de l’IA (555 répondants à la question, 606 entreprises, mars 2026). Les deux enquêtes ne portent ni sur les mêmes populations ni sur les mêmes questions. On suppose donc que l’IA agit d’abord sur les critères de recrutement et peu encore sur les effectifs.

Un retour de [LeadDev](https://leaddev.com/leadership/your-junior-engineers-are-getting-faster-but-are-they-getting-better?ref=blog.ippon.fr) illustre le coût de l’accompagnement, une équipe ayant réduit le délai avant la première contribution significative des juniors de 7 mois à 4, avec deux semaines d’onboarding en plus pour la lecture du code (une équipe, sans groupe témoin, lu par résumé).

## 8\. Conclusion par tableau

Le tableau croise, pour chaque question, les sources qui se répondent, ce qui converge, ce qui diverge avec sa cause probable, et la conclusion retenue. Les causes marquées comme hypothèses n’ont pas été testées par les sources elles-mêmes.

![Tableau de synthèse du recoupement des sources : pour huit questions (usage, gain, goulot, review humaine, qualité, review IA et contexte, coûts, organisation), les sources croisées, ce qui converge, ce qui diverge avec son explication probable, et la conclusion retenue.](./img/adoption-ia-2026/08.png)

*Lecture croisée des sources citées. Les causes de divergence sont mes hypothèses.*

## 9\. Ce qui ne fait pas consensus

La review humaine reste le premier point de désaccord. Selon notre compte rendu sur [Dev With AI 2026](https://blog.ippon.fr/2026/10/19/dev-with-ai-2026-conference/), Brevo garde une review humaine systématique, un intervenant la réserve aux changements sensibles, un autre implémente sans humain après cadrage. Les mesures de la partie 3 donnent aussi deux trajectoires possibles.

Le poids des specs ne fait pas non plus consensus. Betclic juge les méthodes de spécification détaillée trop lourdes pour son équipe, quand un autre intervenant les trouve utiles en solo, et Asana les juge utiles sur les tâches complexes. Jean-Louis Rigau a comparé quatre configurations sur 60 exécutions avec un évaluateur testé par des erreurs volontaires, [pour savoir si un contrôle déterministe suffit ou si un LLM-as-judge apporte quelque chose.](https://blog.ippon.fr/2026/06/19/cycle-de-vie-skill-ia-guide-complet/)

Enfin, l’unité d’analyse change la réponse. Atlassian part du développeur, Octopus de l’organisation, et les deux ne donnent pas la même mesure du gain.

**À tester dans son équipe**

1.  Mesurez le délai avant la première review et la taille médiane de vos PR avant d’accélérer l’écriture ([DX](https://getdx.com/uploads/state-of-ai-impact-in-engineering-q3-report.pdf?ref=blog.ippon.fr), [Greptile](https://www.greptile.com/reports/state-of-ai-coding?ref=blog.ippon.fr)).
2.  Suivez à côté des PR une mesure de livraison, déploiements ou incidents par trimestre ([Octopus Deploy](https://thenewstack.io/deployment-throughput-shows-where-ai-coding-gains-stall/?ref=blog.ippon.fr), [Honeycomb](https://www.honeycomb.io/blog/30-70-prs-day-how-we-managed-not-wreck-systems?ref=blog.ippon.fr)).
3.  Décidez par écrit quelles PR peuvent partir sans relecteur humain, en regard du coût de maintenance observé ([Faros](https://www.faros.ai/blog/ai-speed-trap-takeaways?ref=blog.ippon.fr), [Xia et Miller](https://arxiv.org/abs/2607.09902?ref=blog.ippon.fr)).
4.  Ajoutez aux contrôles automatiques ce que la CI ne voit pas, comme la détection de secrets ou les seuils de complexité ([Sakib et coauteurs](https://arxiv.org/abs/2607.12428?ref=blog.ippon.fr), [Tessl](https://tessl.io/blog/we-measured-what-agents-are-doing-to-our-code?ref=blog.ippon.fr)).
5.  Comparez avec et sans, sur vos tâches, un fichier de contexte, un *skill* ou une spec ([Khatri](https://arxiv.org/abs/2607.27250?ref=blog.ippon.fr), [compte rendu d’Ippon](https://blog.ippon.fr/2026/10/19/dev-with-ai-2026-conference/)).

## Avis personnel

Je pense que les indicateurs les plus cités, heures gagnées déclarées et nombre de PR, mesurent l'activité et laissent de côté ce que l'équipe livre. Les chiffres qui donnent le plus d’informations utiles se situent plus loin dans la chaîne, à la review, au déploiement et au merge. DX relève par exemple 40 minutes avant la première review quand l'IA écrit 20 à 40 % du code, et 82 minutes à partir de 80 %. Il s'agit d'une corrélation que DX présente lui-même comme une hypothèse.

Le fil rouge pour 2027 est donc la mesure, par équipe. Je commencerais par suivre les déploiements, les incidents et le délai avant la première review. J'ajouterais ensuite des [contrôles automatiques](https://blog.ippon.fr/2025/10/06/github-copilot-custom-instructions/), des gardes-fous, comme une file de merge ou la détection de secrets. Ils passeraient d'abord en mode shadow, où l'agent commente sans bloquer, puis deviendraient bloquants, une contrainte à la fois et avec un point chaque trimestre.

### Sources annotées

-   [Stack Overflow](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/?ref=blog.ippon.fr) : usage quotidien déclaré.
-   [GitHub](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/?ref=blog.ippon.fr) : PR démarrées par un agent.
-   [Sonar](https://www.sonarsource.com/blog/state-of-code-developer-survey-report-2027/?ref=blog.ippon.fr) : code commité assisté.
-   [Atlassian, index](https://www.atlassian.com/blog/company-news/introducing-the-atlassian-ai-sdlc-index?ref=blog.ippon.fr) : code mergé, coût, survie du code (données DX).
-   [Atlassian, enquête](https://www.atlassian.com/teams/software-development/state-of-developer-experience-2026?ref=blog.ippon.fr), relayée par [InfoQ](https://infoq.com/news/2026/10/atlassian-devex-2026?ref=blog.ippon.fr) : gain ressenti.
-   [Temporal](https://temporal.io/reports/state-of-development-2026?ref=blog.ippon.fr) : usage des agents, coût.
-   [LeadDev, sondage Harvey](https://leaddev.com/leadership/engineering-leaders-cant-prove-ai-is-paying-off?ref=blog.ippon.fr) : perception par rôle, suivi de l’activité.
-   [CloudBees](https://www.generation-nt.com/communiques-presse/ai-coding-tools-speed-up-development-but-fail-to-cut-costs-it-2085007?ref=blog.ippon.fr) : accélération perçue, qualité perçue, coûts.
-   [DX](https://getdx.com/uploads/state-of-ai-impact-in-engineering-q3-report.pdf?ref=blog.ippon.fr) : débit de PR, délai de première review.
-   [Octopus Deploy](https://thenewstack.io/deployment-throughput-shows-where-ai-coding-gains-stall/?ref=blog.ippon.fr) : déploiements.
-   [incident.io](https://blog.pragmaticengineer.com/the-pulse-details-of-incident-ios-ai-spend/?ref=blog.ippon.fr) : avant et après, coût, PR sans relecteur.
-   [Jellyfish](https://jellyfish.co/blog/tokenomics-2027-rd-budget/?ref=blog.ippon.fr) : coût par utilisateur, PR par ingénieur.
-   [He et coauteurs](https://arxiv.org/abs/2607.01904?ref=blog.ippon.fr) : gain de PR, charge de review.
-   [Microsoft](https://arxiv.org/abs/2607.01418?ref=blog.ippon.fr) : gain de PR des adoptants.
-   [Greptile](https://www.greptile.com/reports/state-of-ai-coding?ref=blog.ippon.fr) : taille des PR, fichiers de règles.
-   [Mergify](https://mergify.com/blog/state-of-merge-queues-2026?ref=blog.ippon.fr) : casse de la branche principale.
-   [IEEE Spectrum](https://spectrum.ieee.org/ai-code-review-software-engineers?ref=blog.ippon.fr) : charge de review chez Bonterra.
-   [Faros](https://www.faros.ai/blog/ai-speed-trap-takeaways?ref=blog.ippon.fr) : PR mergées sans review.
-   [Wu et coauteurs](https://arxiv.org/abs/2611.10058?ref=blog.ippon.fr) : review déclarée et approbation sans examen.
-   [Agarwal et coauteurs](https://www.alphaxiv.org/abs/2607.07980.md?ref=blog.ippon.fr) : merge sans review, dépôts publics.
-   [Xia et Miller](https://arxiv.org/abs/2607.09902?ref=blog.ippon.fr) : merge sans review et maintenance.
-   [Kraishan](https://arxiv.org/abs/2609.17598?ref=blog.ippon.fr) : motifs de sécurité, période ancienne.
-   [Sakib et coauteurs](https://arxiv.org/abs/2607.12428?ref=blog.ippon.fr) : sécurité des PR d’agents, secrets.
-   [Honeycomb](https://www.honeycomb.io/blog/30-70-prs-day-how-we-managed-not-wreck-systems?ref=blog.ippon.fr) : incidents.
-   [Tessl](https://tessl.io/blog/we-measured-what-agents-are-doing-to-our-code?ref=blog.ippon.fr) : complexité.
-   [Veracode](https://www.veracode.com/blog/2026-genai-code-security-report-ai-risk/?ref=blog.ippon.fr) : sécurité des modèles.
-   [ENISA et CERT-EU](https://www.dirittobancario.it/wp-content/uploads/2026/11/Report-ENISA-12-November-2026_compressed.pdf?ref=blog.ippon.fr) : review par IA validée.
-   [Lin et coauteurs](https://arxiv.org/abs/2607.03316?ref=blog.ippon.fr) : acceptation des reviews par IA.
-   [Thoughtworks](https://www.thoughtworks.com/insights/blog/machine-learning-and-ai/refactoring_the_engine_an_incremental_path_to_AI_assisted_delivery?ref=blog.ippon.fr) : agent de review abandonné.
-   [Khatri](https://arxiv.org/abs/2607.27250?ref=blog.ippon.fr) : fichiers de contexte.
-   [Vercel](https://vercel.com/blog/state-of-agent-skills?ref=blog.ippon.fr) : diffusion des **skills**.
-   [Hong et coauteurs](https://arxiv.org/abs/2607.01456?ref=blog.ippon.fr) : défauts des fichiers SKILL.md.
-   [Asana](https://asana.com/inside-asana/spec-driven-development?ref=blog.ippon.fr) : specs, PR et reverts.
-   [GitLab](https://about.gitlab.com/fr-fr/blog/ai-accountability-report/?ref=blog.ippon.fr) : politiques en retard.
-   [KPMG et Numeum](https://kpmg.com/fr/fr/media/press-releases/2026/10/esn-ict-etude-ia-2026.html?ref=blog.ippon.fr) : gains déclarés, recrutement.
-   [Opiiec, via Journal du Net](https://www.journaldunet.com/intelligence-artificielle/1554865-7-des-entreprises-de-la-tech-ont-reduit-leurs-effectifs-a-cause-de-l-ia/?ref=blog.ippon.fr) : réductions d’effectifs.
-   [LeadDev, juniors](https://leaddev.com/leadership/your-junior-engineers-are-getting-faster-but-are-they-getting-better?ref=blog.ippon.fr) : onboarding des juniors.
-   [Stack Overflow](https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/?ref=blog.ippon.fr) apporte des données sur l’usage quotidien déclaré.
-   [GitHub](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/?ref=blog.ippon.fr) apporte des données sur les PR démarrées par un agent.
-   [Sonar](https://www.sonarsource.com/blog/state-of-code-developer-survey-report-2027/?ref=blog.ippon.fr) apporte des données sur le code commité assisté.
-   [Atlassian, index](https://www.atlassian.com/blog/company-news/introducing-the-atlassian-ai-sdlc-index?ref=blog.ippon.fr) apporte des données sur le code mergé, le coût et la survie du code (données DX).
