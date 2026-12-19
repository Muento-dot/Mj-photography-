# Gestion de MJ Photography

Le site est hébergé gratuitement sur GitHub Pages et son contenu est versionné dans `content.json`. Il n’utilise plus Supabase : il n’y a ni compte administrateur sur le site, ni base de données distante, ni téléversement en ligne.

## Modifier les prestations

Éditez la liste `services` dans `content.json`. Chaque formule contient son titre, sa description, son prix, sa devise, son unité, ses détails et son ordre d’affichage. Pour mettre une formule en avant, définissez `featured: true`. Pour la masquer, retirez-la de la liste.

## Ajouter des albums et des photos

1. Ajoutez les images optimisées dans `images/albums/` (JPEG, PNG ou WebP).
2. Dans la liste `albums` de `content.json`, ajoutez un objet avec un `id` unique, le `title`, la `category` (`portrait`, `mariage` ou `evenement`), la `date`, la `description` et une liste `photos`.
3. Pour chaque photo, indiquez `src` comme chemin relatif (par exemple `images/albums/portrait-01.jpg`) ou comme URL publique, puis ajoutez un texte descriptif `alt`.
4. Pour masquer un album, retirez-le de la liste `albums`.

## Publication

Demandez les modifications dans cette conversation : elles sont préparées dans le dépôt et publiées sur GitHub Pages après leur intégration sur la branche `main`. Les changements ne sont pas enregistrés par un formulaire sur le site.

Les demandes de réservation continuent d’être envoyées directement sur WhatsApp.
