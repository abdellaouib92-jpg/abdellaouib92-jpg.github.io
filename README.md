# Stellora

Site vitrine de la boutique Stellora. Les commandes sont envoyées par WhatsApp.

## Gérer les produits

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
