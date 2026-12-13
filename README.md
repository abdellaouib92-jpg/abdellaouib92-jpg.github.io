# Stellora

Site vitrine de la boutique Stellora. Les commandes sont envoyées par WhatsApp.

## Gérer les produits

Une page d’administration séparée est disponible sur `/admin.html`. Elle est
protégée par un mot de passe côté navigateur. Ce mot de passe ne doit pas être
considéré comme une sécurité serveur : toute personne ayant accès aux fichiers
du dépôt peut inspecter son implémentation.

Il n’y a pas de panneau d’administration visible sur le site client. Pour ajouter,
modifier ou retirer un produit, connectez-vous à GitHub avec un compte ayant accès
en écriture au dépôt, puis modifiez `products.json`. Les clients peuvent consulter
le catalogue public, mais seuls les collaborateurs autorisés du dépôt peuvent le
modifier.

Chaque produit utilise ces champs :

```json
{
  "n": "Nom du produit",
  "c": "Vêtements",
  "p": 4500,
  "t": "Description courte",
  "image": "images/nom-du-produit.jpg",
  "l": "https://exemple.com/paiement"
}
```

- `n` : nom, obligatoire.
- `c` : `Vêtements` ou `Accessoires`, obligatoire.
- `p` : prix en DA, nombre supérieur à zéro.
- `t` : description, obligatoire.
- `image` : chemin d’image relatif au site ou URL, facultatif.
- `l` : lien de paiement HTTPS, facultatif.

Pour plusieurs produits, séparez les objets par des virgules dans le tableau JSON.
Laissez `products.json` à `[]` si aucun produit n’est disponible. Ne mettez pas
d’informations privées dans ce fichier : il est accessible au public avec le site.

Après avoir enregistré les changements dans la branche `main`, GitHub Pages publie
la nouvelle liste avec le site.
