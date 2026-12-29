# boutique-woman.fr

Site de Woman, boutique Liu Jo à Belfort. Astro, publié sur Cloudflare (site statique + un petit programme pour le formulaire). Aucun cookie, aucune mesure d'audience, aucune donnée enregistrée.

Le design et les textes viennent de la page d'accueil conçue par Natacha en décembre 2026. Le défilé, le look pièce par pièce et la préparation d'essayage par étapes viennent de la version Astro de novembre 2026.

## Commandes

- `npm install`, puis `npm run dev` : aperçu sur http://localhost:4321 (sans l'envoi du formulaire)
- `npm run apercu` : aperçu complet, formulaire compris (les mails sont simulés)
- Mise en ligne : chaque envoi sur la branche de production est construit et publié par Cloudflare Pages
- `npm run publier:courrier` : publie le service qui envoie les mails du formulaire

## Modifier le contenu

Tout est dans `src/data/site.ts` : horaires, fermetures exceptionnelles, soldes, stories, pièces de la semaine, défilé, avis. Les photos sont dans `public/photos`, en WebP.

Le bandeau des soldes change tout seul selon les dates indiquées. Le statut « Ouvert jusqu'à » suit l'heure de Paris.

## Formulaire d'essayage

`functions/api/essayage.js` transmet la demande à `courrier/index.js`, qui l'envoie par mail sans rien enregistrer. Réglages dans `courrier/wrangler.jsonc` :

- `EXPEDITEUR` : une adresse d'un domaine géré par Cloudflare Email Routing
- `DESTINATAIRE` : doit être une adresse vérifiée dans Cloudflare. Claire pendant les essais, `contact@boutique-woman.fr` à la mise en ligne.

## Avant la bascule du domaine

1. Accord de Natacha.
2. Vraie demande d'essayage reçue sur `contact@boutique-woman.fr`.
3. Enregistrements mail du domaine (MX, SPF, Brevo) recopiés à l'identique, DNSSEC coupé chez OVH au moins 48 h avant le changement de serveurs DNS.
4. WordPress conservé tel quel pour pouvoir revenir en arrière.
