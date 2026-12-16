# NOVA STREAM

*Your Entertainment, Your Way* — site vitrine React + TypeScript + Vite (anciennement BOOSTORA).

## Pages

Navigation par ancres (`#/…`), compatible Vercel sans configuration :

| Page | Adresse |
|---|---|
| Accueil | `/#/` |
| Abonnements | `/#/abonnements` |
| Films & Séries | `/#/films-series` |
| Chaînes TV & Sports | `/#/chaines-sports` |
| Compatibilité | `/#/compatibilite` |
| FAQ | `/#/faq` |
| Contact | `/#/contact` |
| Administration | `/admin` |

## Parcours client

Visiteur → choisit une durée → demande un test gratuit 24h ou un tarif personnalisé → WhatsApp avec message prérempli → prise en charge et activation.

## Configuration

Numéro WhatsApp, nom de marque, messages préremplis et menu : `src/config.ts`.
Durées d'abonnement : `src/pages/Abonnements.tsx`.

## Lancement

```bash
npm install
npm run dev      # développement
npm run build    # vérification + production
```

Voir aussi `README_ADMIN_LOCAL.md` pour l'administration.
