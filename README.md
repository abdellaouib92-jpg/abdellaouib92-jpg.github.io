# Stellora

Site vitrine de la boutique Stellora. Les commandes sont envoyées par WhatsApp.

## Gérer les produits

Une page d’administration séparée est disponible sur `/admin.html`. Elle est
protégée par un token GitHub utilisé uniquement pour publier le catalogue.
Créez un fine-grained personal access token avec accès en écriture au contenu
du dépôt `abdellaouib92-jpg/abdellaouib92-jpg.github.io`, puis saisissez-le dans
`/admin.html`. Le token reste dans la session de cet onglet : il n'est pas ajouté
aux fichiers du site.

Dans l'administration, ajoutez ou modifiez les produits puis cliquez sur
**Publier sur GitHub**. Les images sont envoyées dans `images/` et le catalogue
dans `products.json`. GitHub Pages publie ensuite automatiquement les changements.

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
