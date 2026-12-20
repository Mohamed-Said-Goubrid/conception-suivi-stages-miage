# Suivi des stages et de l’alternance — MIAGE

![Aperçu de MIAGE Suivi Pro](./assets/apercu-miage-suivi-pro.png)

## Le projet

Nous avons étudié en binôme le suivi des stages et de l’alternance du Master MIAGE à l’UPJV. Le travail porte sur les besoins des étudiants, des tuteurs et des responsables de la formation, puis sur la conception d’une plateforme de suivi.

## Ce que nous avons étudié

- La planification des visites entre l’université et l’entreprise.
- La rédaction et la validation des comptes rendus de visite.
- Le dépôt et le suivi des comptes rendus d’activité.
- Le suivi des projets professionnels, des affectations et des situations de rupture.

## Exemple de parcours

Dans le parcours proposé, une visite est planifiée, puis un compte rendu est rédigé et validé par les personnes concernées. Le scénario en ligne illustre ces étapes avec des données fictives.

## Notre démarche

1. Nous avons relevé les besoins des acteurs et étudié les échanges existants.
2. Nous avons décrit les fonctionnalités attendues dans le cahier des charges.
3. Nous avons réalisé des diagrammes UML pour représenter les activités, les cas d’utilisation et les échanges.
4. Nous avons préparé une maquette Figma pour illustrer le parcours proposé.

Le projet présente une étude de conception et une maquette. Les documents permettent de comprendre les choix faits pendant l’étude.

## Voir le parcours

[Parcourir l’exemple de visite et les diagrammes](https://mohamed-said-goubrid.github.io/conception-suivi-stages-miage/)

La page montre un exemple de planification de visite et de validation d’un compte rendu avec des données fictives. Elle sert à illustrer le parcours étudié.

## Maquette Figma et vidéo

Nous avons réalisé en binôme une maquette interactive de MIAGE Suivi Pro. Elle permet de parcourir les écrans et de voir comment les acteurs interviennent dans le suivi d’une visite.

### Pourquoi avoir choisi uniquement le sous-système 3 ?

Dans le cadre des consignes du cours et de nos échanges avec l’enseignante, nous avons choisi de réaliser une maquette complète d’un seul sous-système. Nous voulions vérifier l’ergonomie des écrans sur un parcours réaliste avant de passer à la conception. Nous avons retenu le sous-système 3, consacré à la planification des visites en entreprise et aux comptes rendus de visite (CRV) partagés.

Ce choix nous a permis de travailler sur un parcours complet qui fait intervenir la responsable des stages et alternances, l’étudiant, le tuteur universitaire et les maîtres de stage.

Les entretiens sur MyFormaSup avaient fait ressortir plusieurs difficultés. Le lieu de la visite pouvait être confondu avec le siège social, les rendez-vous se prenaient par e-mail, le texte du CRV était figé et certaines relances arrivaient au mauvais tuteur. La maquette nous a permis de proposer des écrans adaptés à ces situations.

Nous avons aussi pu illustrer des règles du cahier des charges, comme le calcul des 45 jours effectifs d’essai, la suspension des alertes quand un étudiant n’a pas encore d’entreprise, la recherche d’un créneau commun et les relances hebdomadaires. Après trois relances hebdomadaires, le CRV reste ouvert tant qu’il n’a pas été validé. Une relance manuelle reste possible.

### Ce que montre la vidéo

La vidéo suit un scénario d’utilisation de la maquette.

1. La responsable des stages se connecte et passe d’un rôle à l’autre pour illustrer son accès multi-rôles. Elle paramètre les alertes du suivi.
2. Les acteurs indiquent leurs disponibilités dans le calendrier pour planifier la visite. La démonstration montre aussi ce qui se passe lorsqu’aucun créneau commun n’est trouvé.
3. Le tuteur universitaire prépare le compte rendu de visite. Les participants concernés peuvent le compléter ensemble.
4. Le CRV est validé, puis exporté au format PDF. La maquette illustre la règle d’une seule validation par type de tuteur présent.

Les écrans montrent les conséquences des actions sur les autres profils à partir d’un jeu de données de démonstration.

### Essayer la maquette

- [Ouvrir le prototype interactif dans Figma](https://www.figma.com/proto/ab5eO53SKaFXF39WnEBrLy/MIAGE-Suivi-Pro-%C2%B7-Visites-et-CRV-%E2%80%94-Prototype?node-id=0-1&t=cDdXs6rJQty44w7x-1) — choisir un profil depuis l’écran d’accueil pour parcourir les étapes.
- [Regarder la vidéo dans le navigateur](https://mohamed-said-goubrid.github.io/conception-suivi-stages-miage/#video-maquette)
- [Télécharger la vidéo originale](./scenario_maquette.mp4?raw=1)

Dans Figma, les raccourcis en bas du menu permettent de simuler une semaine supplémentaire ou de réinitialiser la démonstration.

## Documents

- [Maquette Figma](https://www.figma.com/design/ab5eO53SKaFXF39WnEBrLy/MIAGE-Suivi-Pro-%C2%B7-Visites-et-CRV-%E2%80%94-Prototype?node-id=0-1&t=WKuOXGpLRdymgrVG-1) — l’accès dépend du partage du fichier.
- [Analyse préliminaire](./documents/analyse-preliminaire.pdf) — contexte, acteurs et besoins.
- [Cahier des charges](./documents/cahier-des-charges.pdf) — fonctionnalités et maquette.


## Organisation du dépôt

- `documents/` rassemble les documents de l’étude.
- `diagrammes/` contient les schémas UML.
- `docs/` contient la page de présentation et le parcours de démonstration.
## Diagrammes

![Architecture fonctionnelle](./diagrammes/architecture-fonctionnelle.png)

Les images ci-dessous détaillent les processus étudiés et les échanges entre les acteurs.

- [Cartographie des fonctionnalités et sous-packages](./diagrammes/cartographie-fonctionnalites.png)
- [Activité de déclaration d’une rupture](./diagrammes/da-2-du-s-s-1.png)
- [Activité de planification des visites](./diagrammes/da-3-du-s-s-3.png)
- [Activité de rédaction et validation du CRV](./diagrammes/da-4-redaction-validation-crv.png)
- [Cycle de dépôt et suivi du CRA](./diagrammes/da-5-cycle-depot-suivi-cra.png)
- [Cas d’utilisation du pilotage et des comptes](./diagrammes/dcu-1-1-comptes-promotions-pilotage.png)
- [Cas d’utilisation des projets, affectations et ruptures](./diagrammes/dcu-1-2-projetspro-affectations-ruptures-2.png)
- [Cas d’utilisation du CRA et du forum](./diagrammes/dcu-2-cra-forum-structure-2.png)
- [Cas d’utilisation de la planification des visites](./diagrammes/dcu-3-1-parametrage-planification-visites-2.png)
- [Cas d’utilisation de la rédaction et co-validation du CRV](./diagrammes/dcu-3-2-redaction-validation-crv-2.png)
- [Cas d’utilisation général](./diagrammes/dcu-general-final-avec-connexion.png)
- [États du projet professionnel de l’étudiant](./diagrammes/diagramme-etat-transition-du-projet-pro-de-l-etudaint.png)
- [Activité de visite du tuteur en entreprise](./diagrammes/diagramme-d-activite-concernant-la-visite-du-tuteur-en-entreprise.jpeg)
- [Activité de mise en place d’un dossier étudiant existant](./diagrammes/diagramme-d-activite-de-la-mise-en-place-d-un-dossier-d-etudiant-existant.jpeg)
- [Activité du sous-système 1, copie](./diagrammes/diagramme-d-activite-du-s-s-1-copie.png)
- [Activité du sous-système 1](./diagrammes/diagramme-d-activite-du-s-s-1.png)
- [Séquence du suivi et de la validation dans l’existant](./diagrammes/diagramme-de-sequence-concernant-le-suivi-et-la-validation-de-crv-sur-myforma-sup-existant.png)
- [Séquence de la visite et du CRV partagé](./diagrammes/diagramme-de-sequence-sur-la-visite-et-la-validation-du-crv-partage.jpeg)
- [Contexte dynamique](./diagrammes/diagramme-contexte-dynamique-2-1-4.png)
