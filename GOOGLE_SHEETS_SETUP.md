# Connecter les commandes à Google Sheets

Le script est dans [`google-apps-script/Code.gs`](google-apps-script/Code.gs).
Il doit être créé depuis le tableau Google Sheets qui recevra les commandes.

1. Ouvrir le tableau dans Chrome. Sur téléphone, ouvrir le menu ⋮ de Chrome et
   activer **Version pour ordinateur** si le menu Extensions n’apparaît pas.
2. Dans le tableau, ouvrir **Extensions → Apps Script**.
3. Remplacer le contenu de `Code.gs` par le script du dépôt, puis enregistrer.
4. Dans Apps Script, ouvrir **Paramètres du projet → Propriétés du script** et
   ajouter `ADMIN_KEY` avec un mot de passe privé et difficile à deviner.
5. Choisir **Déployer → Nouveau déploiement → Application web**. Exécuter en
   tant que ton compte Google et autoriser l’accès à **Tout le monde**, puis
   déployer et autoriser le script.
6. Copier l’URL de l’application web, qui se termine par `/exec`, et la placer
   dans `orders-config.js` à la place de la valeur vide.
7. Publier `orders-config.js` sur GitHub Pages. Dans `/admin.html`, entrer le
   même `ADMIN_KEY`, puis actualiser les demandes.

Le script crée automatiquement l’onglet `Demandes`. Garde le tableau privé.
Toute personne ayant l’URL de l’application web peut envoyer une commande;
seul le code `ADMIN_KEY` permet de consulter ou modifier les commandes.
