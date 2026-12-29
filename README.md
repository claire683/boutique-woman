# boutique-woman.fr

Site de Woman, boutique Liu Jo à Belfort. Astro, publié sur Cloudflare (site statique + un petit programme pour le formulaire). Aucun cookie, aucune mesure d'audience, aucune donnée enregistrée.

Le design et les textes viennent de la page d'accueil conçue par Natacha en décembre 2026. La préparation d'essayage par étapes vient de la version Astro de novembre 2026. Le défilé, le look pièce par pièce et le portant dessiné ont été retirés à la demande de Claire (29/12/2026) : ils restent dans l'étiquette git `woman-avant-retrait-2026-12-29`.

## Commandes

- `npm install`, puis `npm run dev` : aperçu sur http://localhost:4321 (sans l'envoi du formulaire)
- `npm run apercu` : aperçu complet, formulaire compris (les mails sont simulés)
- Mise en ligne : chaque envoi sur la branche `refonte-design-natacha` est construit et publié par Cloudflare (projet Pages `boutique-woman` et service `boutique-woman-courrier`). La branche `main` garde la version d'essai de novembre sur GitHub Pages : ne pas y envoyer la refonte
- `npm run publier:courrier` : publie le service qui envoie les mails du formulaire

## Modifier le contenu

Tout est dans `src/data/site.ts` : horaires, fermetures exceptionnelles, soldes, stories, pièces de la semaine, avis. Les photos sont dans `public/photos`, en WebP.

Le bandeau des soldes change tout seul selon les dates indiquées. Le statut « Ouvert jusqu'à » suit l'heure de Paris.

## Formulaire d'essayage

`functions/api/essayage.js` transmet la demande à `courrier/index.js`, qui l'envoie par mail sans rien enregistrer. Réglages dans `courrier/wrangler.jsonc` :

- `EXPEDITEUR` : une adresse d'un domaine géré par Cloudflare Email Routing
- `DESTINATAIRE` : doit être une adresse vérifiée dans Cloudflare. Claire pour l'instant. À remplacer par `contact@boutique-woman.fr`, redirection OVH active vers la boîte de Natacha (vérifié le 29/12/2026), dès que l'adresse est confirmée dans Cloudflare Email Routing.

## Avant la bascule du domaine

1. Accord de Natacha (confirmé par Claire le 29/12/2026).
2. Vraie demande d'essayage reçue par le destinataire.
3. Seul `www` pointe vers Cloudflare (CNAME chez OVH). Serveurs DNS, DNSSEC et mails ne changent pas.
4. WordPress conservé tel quel pour pouvoir revenir en arrière.
