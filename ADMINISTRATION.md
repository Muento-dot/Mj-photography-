# Gestion de MJ Photography

Le site est hébergé gratuitement sur GitHub Pages et son contenu est versionné dans ce dépôt. Il n’utilise plus Supabase : il n’y a ni compte administrateur sur le site, ni base de données distante, ni téléversement en ligne.

## Modifier les prestations

Éditez `site-content.js`. La liste `services` contient le titre, la description, le prix, la devise, l’unité, les détails et l’ordre d’affichage de chaque formule. Pour masquer temporairement une prestation, définissez `active: false`. Pour la mettre en avant, définissez `featured: true`.

## Ajouter des albums et des photos

1. Ajoutez les images optimisées dans `images/albums/` (JPEG, PNG ou WebP).
2. Dans la liste `albums` de `site-content.js`, ajoutez un objet avec un `id` unique, le `title`, la `category` (`portrait`, `mariage` ou `evenement`), le `categoryLabel`, la `date`, la `description` et une liste `photos`.
3. Pour chaque photo, indiquez `src` comme chemin relatif, par exemple `images/albums/portrait-01.jpg`, et un texte descriptif `alt`.
4. Pour masquer un album sans le supprimer, définissez `published: false`.

## Publication

Demandez les modifications dans cette conversation : elles sont préparées dans le dépôt et publiées sur GitHub Pages après leur intégration sur la branche `main`. Les changements ne sont pas enregistrés par un formulaire sur le site.

Les demandes de réservation continuent d’être envoyées directement sur WhatsApp.
