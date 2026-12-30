# Contribuer à l’Atlas HODACE

1. Lire [REPRISE.md](REPRISE.md) et contrôler la branche, le dernier commit et la version réellement affichée. Consulter [DECISIONS.md](DECISIONS.md) et la section utile du [guide](README.md). La [feuille de route](ROADMAP.md) consigne des idées. Se limiter à la mission demandée et aux publications autorisées.
2. Partir du code de la révision visée. Éviter les remplacements globaux dans les longues lignes de données ou du lecteur PDF. Préserver les travaux en cours et les fichiers externes à la mission. Ne jamais engager de nettoyage global du poste ou du dépôt.
3. Préserver la qualité graphique, les interactions, l’usage au clavier, les petits écrans et la réduction des animations. Vérifier les accès depuis le menu, les fiches et les liens directs, puis Retour et le changement de module. Voir [ARCHITECTURE.md](ARCHITECTURE.md).
4. Garder les documents originaux et données de visite hors du dépôt. Utiliser uniquement des exemples fictifs pour les tests. Conserver le pixel unique en fin de page, sa politique `no-referrer` et l’absence de comptage interne. Intercepter la requête lors des essais.
5. Pour une évolution applicative, fixer la cible à partir de la version actuelle et conserver une seule définition de version dans le code. Mettre à jour dans la même livraison les rubriques d’aide concernées, les documents de maintenance, les tests et le point de reprise. Une mise à jour purement documentaire ne change pas la version de l’application.
6. Rejouer les [contrôles](TESTS.md) appropriés et décrire le résultat observable. En cas d’écart, consigner le parcours, le résultat et la limite. Un test non exécuté reste à faire. Modifier les entrées et les usages à la source dans `catalogueAtlas` de `index.html`. Conserver les identifiants stables, relever les passerelles, actualiser les dépendances, puis exécuter `python tests/catalogue.py --write` et contrôler le diff des deux documents générés.
7. Avant une publication autorisée, vérifier la tête distante, le diff et la liste des fichiers. Si la branche a avancé, intégrer ses changements puis retester. Publier sans forcer, vérifier le commit distant et distinguer le dépôt du déploiement Pages. Retirer uniquement les résidus créés pour la mission. Donner le lien, les vérifications, les limites et la prochaine étape proposée.

## Repères rapides

- Entrée de l’application · [index.html](index.html), branche `main`, racine.
- Inventaire de référence · [CATALOGUE.md](CATALOGUE.md) et [FONCTIONNALITES.md](FONCTIONNALITES.md).
- Historique · [CHANGELOG.md](CHANGELOG.md).
- Premier contrôle depuis la racine · `python tests/reprise.py`.
- Vérification en navigateur · `python tests/navigation.py` après installation des dépendances de test.
