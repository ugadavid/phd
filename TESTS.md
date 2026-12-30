# Recette de reprise · ATL-010

Ces contrôles s’exécutent depuis la racine d’une copie du dépôt. Ils démarrent avec une bibliothèque vide et ne demandent ni compte, ni PDF, ni historique de conversation. Ils ne modifient pas le site. Les dépendances de test ne servent pas à l’usage de l’Atlas.

## Tout rejouer depuis une copie neuve

Utiliser une copie de `main` avec l’historique Git, Python 3.10+ et Chromium installé selon la section 2. Depuis la racine, choisir un dossier neuf situé hors de la copie. Si `--sortie` est omis, le lanceur crée un dossier temporaire et indique son chemin.

```sh
python tests/recette.py --sortie ../bilan-atlas
python tests/bulletin.py ../bilan-atlas/bilan.json
```

Le premier script [lance les treize suites](tests/recette.py), produit un journal par suite et un bilan JSON. Option `--jobs 2` pour deux suites simultanées si la machine le permet. Le lancement séquentiel par défaut réduit les risques de délais dépassés. Une erreur laisse un code non nul. Lire le journal indiqué et rechercher `ECHEC` pour obtenir la largeur, la destination et le geste en cause. Un défaut de configuration ou une interruption laisse un bilan incomplet. Les captures avant et après un écart visuel sont écrites dans le dossier du bilan. Garder les sorties hors du site public.

Sans historique Git, fournir `--reference CHEMIN/index.html` avec le fichier exact du [jalon ATL-009](https://github.com/ugadavid/phd/blob/afcc52eab6f1e26733c0f8fae7edba05f7e72584/index.html). Le lanceur contrôle son SHA-256 avant toute exécution. Pour changer de référence, valider d’abord les écarts et mettre à jour la révision et l’empreinte dans le lanceur. Ne pas prendre automatiquement la version en cours comme référence.

Le second script vérifie le bulletin publié pour ce jalon. Pour le régénérer, relire les descriptions, adapter la date et les repères du modèle si nécessaire, puis ajouter `--write`. Les résultats incomplets ou associés à une autre empreinte du site sont refusés. Les tests de la page vérifient les filtres, le cas vide, le clavier, le gag SQL et le pixel. Le bulletin précédent reste celui de la version indiquée tant qu’une nouvelle recette complète n’a pas été validée.

### Vitrine · ATL-010

`python tests/vitrine.py` simule Pages avec les fichiers livrés dans un sous-répertoire. Vérifier le nombre du menu livré dans la sortie. Essayer aussi une exportation universitaire, une huitième entrée sans passerelle, les choix ADN, une ancienne configuration locale, des invitations et cinq erreurs de lecture à 1 440 et 390 px. Vérifier visuellement le panneau complet des Coulisses sur le Web. Les comparaisons des bandeaux excluent la zone du nouveau bouton et des compteurs. Le test de navigation part de l’intégrale et le test d’aperçu HTTP sert un JSON à 33 entrées pour exercer les six prérequis.

### Compléments d’ATL-009

- [Matrice](tests/parcours.py) · 42 destinations par largeur, 1 440 et 390 px. Un chemin réel pour chaque ligne, suivi d’un contrôle des noms des commandes usuelles exposées à Chromium et d’un contrôle de largeur du document. L’ordre du catalogue permet notamment de relire dans le carnet l’essai réalisé au labo. Pour une nouvelle destination, créer le scénario et la ligne de [bulletin](tests/bulletin.py).
- [Données](tests/donnees.py) · Vérifications de structure et de cohérence, menus à 930 et 931 px, recherche, fenêtre d’aide, PDF synthétique généré en mémoire, refus d’un fichier invalide, note relue dans IndexedDB, export et suppression annulée puis confirmée.
- [Images](tests/visuel.py) · Sept vues et le bandeau des Coulisses par largeur en mouvement réduit. Comparaison exacte des captures PNG. Pour les deux en-têtes dynamiques, vérifier le numéro attendu puis remplacer seulement sa valeur visible dans les copies de contrôle. Ajouter les sept captures de Reviewer 2 par largeur via sa commande avec référence.

## 1. Contrôle sans réseau

Avec Python 3.10 ou plus récent, lancer la commande suivante.

```sh
python tests/reprise.py
python tests/assemblage.py
```

Le premier contrôle vérifie que l’assemblage redonne exactement le fichier distribué. Le second reconstruit une copie vierge en répertoire temporaire, essaie une modification ciblée et vérifie qu’une source absente, vide, en double, orpheline, un JSON illisible ou une fermeture de balise inattendue n’écrasent jamais la dernière sortie valide.

La reprise lit les dix documents Markdown de référence et les chemins locaux indiqués dans leurs liens. Il vérifie la version, les identifiants des projets, les 79 pages indexées, le relevé des 33 accès dans l’ordre du menu, les dix missions, la présence de l’historique initial et l’image de fréquentation. Il ne consulte pas les liens externes. Il dépend de la structure actuelle du menu et du tableau dans [FONCTIONNALITES.md](FONCTIONNALITES.md). Lors d’une évolution volontaire, adapter les repères au nouveau contrat après vérification.

### Contrôler ou actualiser le catalogue

`python tests/catalogue.py` vérifie les identifiants, les groupes, les paramètres, les références entre destinations, les cycles de prérequis et la présence des repères hors catalogue. La comparaison des fichiers générés signale toute divergence. Ce contrôle est inclus dans `reprise.py`.

Chaque pilote doit se retrouver dans une unique déclaration globale en début de ligne pour produire les liens vers les sources. Pour modifier l’inventaire, éditer [catalogue.json](_src/donnees/catalogue.json), exécuter `python assembler.py --write` puis `python tests/catalogue.py --write`, puis examiner [CATALOGUE.md](CATALOGUE.md) et les quatre tableaux de [FONCTIONNALITES.md](FONCTIONNALITES.md). Le reste du second document est conservé. Ne jamais corriger uniquement les tableaux générés. Vérifier les nouvelles fonctions dans leur contexte et mettre à jour les essais.

## 2. Contrôle dans Chromium

Installer Playwright pour Python dans un environnement isolé. L’installation peut télécharger des dépendances. Les commandes suivantes fonctionnent avec un environnement virtuel activé. Sous Windows, `py` peut remplacer `python` si nécessaire.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/navigation.py
python tests/reviewer.py
python tests/encyclopedie.py
python tests/coulisses.py
python tests/profils.py
python tests/apercu.py
python tests/visite.py
```

Pour réutiliser un exécutable Chromium compatible installé localement, renseigner la variable d’environnement `CHROMIUM_PATH` avec son chemin et omettre l’installation du navigateur. Les essais ATL-001 ont utilisé Playwright Python 1.62.0 et Chromium disponible sur le poste de test. L’installation à neuf sur un autre système reste à vérifier.

[Visite universitaire](tests/visite.py) rejoue les sept étapes et leurs sept outils avec Retour, le tri des quinze projets, la provenance, la comparaison, les curseurs au clavier, la conclusion et le redémarrage. Vérifier la copie et son repli, les adresses directes, le profil inconnu et l’accès depuis F1. Les accès au stockage sont piégés en visite. Le compteur intercepté doit rester unique pendant le parcours, aperçu compris.

[Aperçu](tests/apercu.py) vérifie le cadre sur fichier autonome et serveur HTTP local. Contrôler les entrées réellement rendues, les 18 et 19 passerelles, le retour de Reviewer 2, la distinction entre coupure, réparation et désactivation, le transfert et la restauration. Le test doit voir une seule image de comptage par chargement principal. Vérifier visuellement les deux largeurs et la lisibilité à taille réelle.

[Profils](tests/profils.py) vérifie les sept modèles, la copie automatique et son repli, les noms et les conflits, les échanges JSON, la reprise, le refus du stockage et le lien DC9 dans deux contextes. Intercepter le pixel et vérifier qu’aucune base PDF ne s’ouvre en visite. Contrôler aussi le survol du facteur sur écran étroit. Le sélecteur doit rester stable.

[Coulisses](tests/coulisses.py) vérifie DC9 et la conservation de la lettre, les restrictions de menu et de fiche, les liens fermés, le retour arrière, le rechargement, la recherche, la suspension des dépendances, les onglets, les sources ADN, les sept entrées et un refus d’écriture simulé. Le stockage de test est jetable. Vérifier également l’accès par F1, le mode compact et l’absence de données réelles dans les exemples.

[Encyclopédie](tests/encyclopedie.py) ouvre directement le fichier autonome à 1 440 et 390 px, avec interception du pixel. Il contrôle les notices, les 294 rendus de chapitres par largeur et les 295 usages distincts, les recherches séparées, le parcours DBA, la révision fictive, Retour, la pause, la carte, le menu d’aide, les fragments et les traces de recherche. Le contrôle de largeur ne remplace pas une inspection visuelle. Tester aussi le passage entre les vues à la souris et au clavier.

Le script de navigation lance un serveur temporaire sur `127.0.0.1` et un port libre. Il ouvre des profils de test séparés à **1 440 et 390 px**, avec réduction des animations. Il bloque les requêtes vers l’extérieur avant l’ouverture de l’Atlas. Il signale les destinations externes inattendues et les erreurs JavaScript non interceptées.

- Sur chaque largeur, ouvrir DC9, compter les raccourcis, passer au manuscrit de Reviewer 2 et vérifier les deux résultats SQL.
- Revenir à la fiche, ouvrir les 14 ponts de DC9 parmi les 105 duos et revenir à la fiche avec Retour.
- Vérifier une tentative pour le pixel invisible, aucune autre pendant cette navigation, puis une nouvelle tentative au rechargement. Contrôler l’absence d’en-têtes Referer et Cookie sur la requête.
- Comparer les actions des boutons générés sur les quinze fiches aux passerelles du catalogue, y compris les exceptions DC6 et DC12. Ouvrir F1 et retrouver le lien du catalogue sans le suivre.
- Parcourir les 33 accès en repartant de l’accueil pour chacun, vérifier les fragments initiaux et distinguer les vues qui partagent la même adresse. Un chargement complet par entrée est volontaire. Le service de comptage ne reçoit rien.

Le script de navigation termine avec deux lignes de réussite. En cas d’échec, relever la commande, la version, la largeur, l’accès et le premier message d’erreur. Pour un menu différent, comparer `guideGroups` au relevé. Pour un défaut de Retour, inspecter `frame`, `signature` et `replay` avant toute correction. Ne pas supprimer les données réelles pour remettre le test au vert.

## 3. Vérifications manuelles selon les changements

| Parcours | Résultat à examiner |
|---|---|
| Aide F1, puis fin de fenêtre et réouverture | Présentation, Raccourcis, Version et Outils restent accessibles au clavier. |
| Accueil, filtres, fiche, expérience, Retour | Sélection, vue, focus et position restent cohérents. Comparer à 930 et 931 px. |
| Découverte, changement d’ambiance et pause | La scène se poursuit sans redémarrage. Vérifier la réduction du mouvement et l’absence de voix. |
| Orientation, jeu à l’aveugle et portrait | La copie contient les résultats attendus, sans révélation prématurée des projets du jeu ni promesse d’admission. |
| Reviewer 2 | Répondre aux trois avis, modifier la lettre, obtenir un verdict, réviser puis copier les versions. Recharger et contrôler la reprise. |
| Bibliothèque | Tester un document autorisé dans un profil de test, la persistance choisie, les notes et leur export. Essayer aussi sans stockage, traduction ou presse-papiers disponibles. |
| Publication de l’application | Comparer les fichiers attendus et les empreintes distantes, vérifier le déploiement Pages puis une interaction sur l’adresse publique. Cette visite peut être comptée. |

## Reviewer 2 en fichier autonome

`python tests/reviewer.py` isole le seul HTML dans un répertoire temporaire et ouvre directement le DC9 en mode fichier à deux largeurs. Les appels externes sont bloqués. Le scénario vérifie aussi le rechargement du brouillon, Retour, une première décision négative, la révision acceptée, les deux versions dans la copie manuelle de secours, l’annulation de la suppression, le carnet et le signalement d’un enregistrement illisible. Le profil de test est jetable.

Pour comparer le rendu à ATL-002, depuis une copie Git disposant de cette révision, utiliser un nouveau chemin libre pour la copie de référence. La commande suivante écrit les octets sans conversion par le terminal.

```sh
python -c "from pathlib import Path; import subprocess; Path('../atlas-002.html').open('xb').write(subprocess.check_output(['git','show','0e76550fa3f59d09fdbd9d3600e5e3a603ca8f23:index.html']))"
python tests/reviewer.py --reference ../atlas-002.html
```

Retirer ensuite uniquement la copie de référence créée pour cet essai. Les sept captures par largeur sont comparées en mémoire dans la même exécution Chromium. Un écart graphique volontaire demande une nouvelle référence validée.

## Périmètre

Ces contrôles forment le socle de reprise. Le passage par un bouton ne prouve pas chacune des fonctions qu’il ouvre. Ces contrôles ne qualifient ni les contenus scientifiques, ni tous les scénarios, ni un serveur de comptage réel, ni les appareils physiques. Un scénario par destination ne couvre pas toutes les variantes. Le contrôle automatisé des noms et du clavier ne vaut pas audit complet d’accessibilité. Les voix, la traduction Chrome et les appareils réels restent à essayer séparément.
