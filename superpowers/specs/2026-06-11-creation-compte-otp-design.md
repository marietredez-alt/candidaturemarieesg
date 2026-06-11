# Spec — Création de compte & validation SMS OTP

**Date :** 2026-06-11
**Scope :** Étape "Création de compte" du parcours de candidature ESG + écran OTP
**Statut :** Approuvé pour implémentation

---

## Contexte

Dans le prototype actuel, l'étape "Création de compte" regroupe les coordonnées du candidat et la sélection de sa formation en un seul formulaire. Aucune validation OTP ni logique de compte existant n'est implémentée. Cette spec définit le comportement attendu complet, des prérequis jusqu'à la création effective du compte.

---

## Décisions de conception

| Question | Décision |
|---|---|
| Authentification | OTP SMS uniquement — pas de mot de passe |
| Numéro déjà existant | Option A : erreur inline + lien "Se connecter" |
| Compte créé quand ? | Après validation du code OTP (pas avant) |
| Numéros étrangers | Acceptés (format international) |
| Trafic retour | ~10 % → ne justifie pas un écran "Créer / Se connecter" séparé |

---

## Critères d'acceptation

### AC1 — Prérequis (formulaire)

Le bouton "Créer mon compte" est **inactif** tant que toutes les conditions suivantes ne sont pas remplies :

- Prénom rempli (non vide)
- Nom rempli (non vide)
- Email au format valide (ex. `nom@domaine.fr`)
- Numéro de téléphone valide (format international accepté)
- Formation sélectionnée : niveau + rythme + nom de la formation
- Case CGU cochée (avec lien vers les CGV)

Si l'utilisateur tente de soumettre avec des champs invalides, un **message d'erreur inline** s'affiche sous chaque champ concerné.

### AC1.e — Numéro déjà existant

Si le numéro de téléphone saisi correspond à un compte ESG existant :
- Erreur inline sur le champ téléphone : *"Un compte existe déjà avec ce numéro. [Se connecter →]"*
- Le lien "Se connecter" lance directement le flux OTP sur ce numéro existant.

### AC2 — Soumission réussie

Tous les prérequis remplis → bouton actif → clic :
- Un SMS avec le code OTP est envoyé au numéro saisi.
- L'écran OTP s'affiche.
- Le compte n'est **pas encore créé** à ce stade.

### AC3 — Écran OTP

L'écran affiche :
- Titre : *"Entrez le code reçu par SMS"*
- Numéro masqué (ex. `+33 6 •••• •• 78`)
- Champ de saisie du code
- Bouton de validation
- Lien "Renvoyer un code"

Le code OTP est valide **1 minute**.

### AC4.a — Code valide (dans le délai)

Code correct saisi dans le délai → **compte créé** → passage au Récapitulatif.

### AC4.b — Code invalide

- Message d'erreur affiché, champ vidé.
- L'utilisateur peut **réessayer immédiatement** sans délai d'attente.
- **Limite : 3 tentatives.** À la 3e → AC4.d.

### AC4.c — Renvoyer un code

- Bouton "Renvoyer un code" → nouveau SMS envoyé, nouveau délai d'1 minute.
- **Maximum 3 renvois.** Au-delà → AC4.d.

### AC4.d — Limite atteinte (3 tentatives ou 3 renvois épuisés)

- Message : *"Recommencez plus tard"*
- Bouton **"Contactez-nous"** → ouverture d'une **popin** contenant :
  - Champ texte libre (description du problème)
  - Champ adresse email
  - Bouton de soumission

---

## Hors scope (v1)

- Confirmation de réception du formulaire de contact (AC4.d)
- Comportement du bouton retour depuis l'écran OTP
- Parcours d'inscription post-admission
