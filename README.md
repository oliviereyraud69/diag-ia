# Diagnostic IA Express - version statique premium

Cette version est pensée pour être la plus simple possible à déployer.

## Ce qu'il faut faire

1. Dézipper le dossier si besoin.
2. Envoyer tous les fichiers sur GitHub.
3. Importer le dépôt dans Vercel.
4. Cliquer sur Deploy.

## Personnalisation simple

Dans `script.js`, tout en haut :

- `brandName` = votre nom / votre société
- `bookingUrl` = votre lien Calendly

## Comment récupérer les leads

Cette version est volontairement sans dépendance technique.

Aujourd'hui, elle :
- calcule le score
- affiche le résultat
- génère une synthèse téléchargeable
- pousse au rendez-vous

Pour brancher une vraie collecte automatique des leads, il suffit ensuite de connecter le formulaire à :
- Formspree
- HubSpot
- Brevo
- Zapier / Make

## Fichiers du projet

- `index.html` : page principale
- `styles.css` : design
- `script.js` : logique questionnaire + score + formulaire
- `vercel.json` : config simple Vercel

