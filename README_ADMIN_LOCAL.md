# NOVA STREAM — Première étape du dashboard Admin

Cette version ajoute une première interface d'administration tout en conservant le site public.

## Accès

- Site public : `/`
- Administration : `/admin`

## Modules visibles

- Vue générale (dashboard)
- Commandes (prochaine étape)
- Produits (prochaine étape)
- Gestion du stock (prochaine étape)
- Paramètres (prochaine étape)

## Stockage local

Le fichier `src/admin/storage.ts` centralise les accès au stockage du navigateur.

Clés réservées :

- `novastream_orders_v1`
- `novastream_plans_v1`
- `novastream_settings_v1`

Les données sont enregistrées dans le `localStorage` du navigateur utilisé. Elles ne sont pas partagées entre appareils ou navigateurs. Effacer les données du site dans le navigateur peut les supprimer.

Le dashboard affiche des valeurs nulles et un état vide tant qu'aucune commande ni aucun produit n'a été enregistré. Aucun chiffre de démonstration n'est présenté comme une donnée réelle.

## Installation / lancement sur votre ordinateur

Dans le dossier du projet :

```bash
npm install
npm run dev
```

Pour vérifier la compilation :

```bash
npm run build
```

Le dossier `node_modules` n'est pas inclus dans cette archive : il doit être réinstallé sur votre ordinateur avec `npm install`.

## Migration

Les anciennes données `boostora_*` déjà présentes dans le navigateur sont recopiées automatiquement vers les nouvelles clés `novastream_*` à la première lecture.
