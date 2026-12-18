# Administration de MJ Photography

La vitrine publique est hébergée sur GitHub Pages et lit désormais les prestations et albums dans `content.json`. Pour les changements courants, transmettez les tarifs, textes et photos à intégrer au dépôt GitHub; la publication se fait ensuite via GitHub Pages. Les images du portfolio doivent être ajoutées sous `images/albums/` et référencées dans `content.json`.

Le panneau et les fichiers d’administration Supabase sont conservés dans le dépôt, mais les changements qui y sont faits ne mettent pas à jour la vitrine publique. La configuration Supabase ci-dessous décrit toujours l’installation du panneau et du stockage Supabase si vous choisissez de vous en servir.

## Gestion du contenu public avec GitHub

- Modifiez la liste `services` dans `content.json` pour changer les prix, devises, descriptions, détails ou offres visibles.
- Ajoutez les fichiers photo à `images/albums/`, puis ajoutez un objet album à la liste `albums`. Chaque photo doit avoir son chemin de dépôt et un texte alternatif.
- Les catégories reconnues sont `portrait`, `mariage` et `evenement`. Un album vide ou sans photos n’est pas utile dans la galerie.
- Après chaque modification publiée sur `main`, GitHub Actions redéploie le site.

Exemple de structure d’album :

```json
{
  "id": "mariage-exemple",
  "title": "Mariage Exemple",
  "category": "mariage",
  "date": "2026",
  "description": "Cérémonie et réception.",
  "photos": [
    {
      "src": "images/albums/mariage-exemple-01.jpg",
      "alt": "Les mariés pendant la cérémonie"
    }
  ]
}
```

## Configuration initiale de Supabase

1. Créez un projet Supabase, puis ouvrez **SQL Editor**.
2. Exécutez `supabase/schema.sql`. Le script crée les tables, les règles d’accès, le bucket privé du portfolio (JPEG/PNG/WebP, 15 Mo maximum par photo) et les trois prestations actuelles. Les visiteurs ne peuvent obtenir des liens temporaires que pour les photos d’albums publiés; les administrateurs peuvent également consulter les brouillons. Si le schéma avait déjà été exécuté, réexécutez-le pour rendre le bucket privé et appliquer les nouvelles règles.
3. Dans **Authentication → Users**, créez et confirmez le compte `glorymuento100@gmail.com`.
4. Dans SQL Editor, exécutez `supabase/bootstrap-owner.sql`. Ce script attribue le rôle `owner` à cette adresse et échoue explicitement si le compte n’existe pas encore.
5. Dans **Project Settings → API**, copiez l’URL du projet et la clé publique (publishable ou ancienne clé anon) dans `supabase-config.js`. Ce sont des valeurs destinées au navigateur ; n’utilisez pas la clé service-role ici.
6. Dans **Authentication → URL Configuration**, définissez l’URL du site et ajoutez l’URL `/admin.html` de GitHub Pages aux redirections autorisées. Pour ce dépôt, l’adresse habituelle est `https://Muento-dot.github.io/Mj-photography-/admin.html`.
7. Déployez la fonction Edge `supabase/functions/invite-editor/index.ts` et configurez ces secrets :
   - `SITE_ORIGIN` : origine seule, par exemple `https://Muento-dot.github.io`
   - `SITE_URL` : URL complète de base GitHub Pages, par exemple `https://Muento-dot.github.io/Mj-photography-`
   - `SUPABASE_SERVICE_ROLE_KEY` : clé service-role secrète du projet
   - `SUPABASE_URL` et `SUPABASE_ANON_KEY` : URL du projet et clé publique

   La clé service-role doit rester dans les secrets de la fonction Supabase et ne doit jamais être publiée dans le dépôt.
8. Publiez le site puis ouvrez `/admin.html` et connectez-vous avec `glorymuento100@gmail.com`.

## Utilisation

Le propriétaire peut modifier les prix et les détails des prestations, masquer une offre, gérer les albums/photos et inviter des administrateurs secondaires par e-mail. Les éditeurs peuvent gérer les prestations et le portfolio, mais pas les comptes. Les photos se téléversent directement depuis le tableau de bord ; seuls les fichiers JPEG, PNG ou WebP de 15 Mo maximum sont acceptés. Les liens temporaires des photos expirent après une heure.

Si GitHub Pages utilise un domaine personnalisé ou une autre adresse, mettez à jour l’URL de redirection autorisée dans Supabase Auth ainsi que les valeurs `SITE_ORIGIN` et `SITE_URL` de la fonction Edge.
