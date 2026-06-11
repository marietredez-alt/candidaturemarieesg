# ESG — Espace Candidat · Contexte Produit

## Règles d'autorisation — IMPORTANT

Avant d'effectuer l'un des changements suivants, demander explicitement l'autorisation à l'utilisateur et attendre sa confirmation :

- **Architecture** : toute modification de la structure des fichiers, de la navigation entre pages, ou du modèle de données (étapes, statuts, champs)
- **Charte graphique** : tout changement de couleurs, typographie, espacements, composants UI, ou règles d'usage définies dans `charte.html`
- **Modification d'une fonctionnalité existante** : tout changement de comportement d'une fonctionnalité déjà spécifiée ou prototypée (pas les ajouts de nouvelles fonctionnalités, seulement les modifications)

Ne jamais implémenter ces changements sans confirmation explicite, même si la modification semble mineure.

---

## Règle de maintenance — IMPORTANT

Le fichier `specs.html` est le document de référence des spécifications fonctionnelles. Il est accessible depuis la nav du prototype (bouton "Specs ↗").

**Toute modification du prototype `index.html` doit être répercutée dans `specs.html` dans la même session.** Cela inclut :
- Ajout ou suppression d'une étape dans le parcours
- Modification de champs (labels, obligatoire/optionnel, validation)
- Changement de statuts ou de leur logique de transition
- Nouveau comportement de navigation
- Nouvelle règle métier
- Tout élément passant en ou hors scope

Ne jamais laisser `specs.html` désynchronisé du prototype.

---

## Groupe & École

- **Groupe** : Galileo Global Education — groupe d'enseignement privé regroupant plusieurs écoles (art, business, etc.)
- **École** : ESG (École Supérieure de Gestion) — école de commerce
- **Implantation** : 10 campus en France (Paris, Lyon, Bordeaux, Nantes, Rennes, Toulouse, Strasbourg, Rouen, Montpellier, Tours)

---

## Charte graphique

Toujours respecter ces couleurs et styles dans les prototypes et spécifications visuelles.

| Rôle | Valeur |
|---|---|
| Aubergine (primaire, header, nav) | `#2d1748` |
| Orange (CTA, accent, liens actifs) | `#e8631c` |
| Blanc | `#ffffff` |
| Or (badge, détails secondaires) | `#c9a020` |
| Fond clair | `#f5f6f8` |
| Texte principal | `#1a1a2e` |
| Texte secondaire / muted | `#6b7280` |

- **Typographie** : sans-serif moderne, uppercase pour les CTAs principaux
- **Bouton CTA principal** : fond orange `#e8631c`, texte blanc, uppercase, border-radius arrondi
- **Nav/Header** : fond aubergine `#2d1748`, texte blanc
- **Responsive** : mobile-first — la majorité des candidatures démarrent sur mobile, le parcours peut se terminer sur desktop

---

## Parcours de candidature (7 étapes)

```
Étape 1 — Sélection de la formation
  › Niveau (Bac, Bac+2, Bac+3, Bac+5)
  › Rythme (Initial / Alternance)
  › Nom de la formation
  › Campus souhaité

Étape 2 — Création de compte
  › Nom & Prénom
  › Numéro de téléphone
  › Adresse e-mail
  › Mot de passe

Étape 3 — Validation du compte (SMS)
  › Envoi d'un code OTP par SMS
  › Saisie du code pour valider le compte et s'authentifier la première fois

Étape 4 — Récapitulatif
  › Résumé de la formation choisie
  › Prix de la candidature affiché

Étape 5 — Informations personnelles
  › Adresse postale (rue, code postal, ville)
  › Date de naissance
  › Nationalité

Étape 6 — Parcours académique
  › Dernier diplôme obtenu (intitulé, établissement, année)
  › Documents obligatoires : diplôme/relevé de notes, pièce d'identité, CV

Étape 7 — Paiement
  › Règlement des frais de candidature

→ Confirmation : lien vers "Mon compte candidat"
```

---

## Statuts de candidature

| Statut | Déclencheur |
|---|---|
| **Candidature démarrée** | Compte créé, formulaire en cours |
| **Candidature incomplète** | Documents manquants ou paiement non validé |
| **Dossier en cours de vérification** | Candidature complète et payée, en attente du call center |
| **Entretien d'admission planifié** | Dossier validé par le call center, créneau sélectionné |
| **Admis** | Entretien passé, réponse positive |
| **Non admis / Réorienté** | Entretien passé, réponse négative (l'équipe propose une formation alternative) |

---

## Workflow de validation (call center ESG)

1. Le candidat soumet son dossier complet + paie les frais
2. Le **call center ESG** vérifie les pièces :
   - **Dossier complet et valide** → passage en statut candidat, appel pour planifier un rendez-vous d'admission
   - **Dossier incomplet** → rappel du prospect pour lui demander de compléter son dossier
   - **Dossier invalide** → réorientation vers une formation éligible
3. Le candidat sélectionne un **créneau d'entretien** (interface de prise de RDV)
4. L'entretien est conduit par l'**équipe admissions** de l'école
5. Résultat transmis par **e-mail et via l'app** :
   - Positif → statut **Admis**, démarrage du parcours d'inscription *(hors scope v1)*
   - Négatif → statut **Non admis**, proposition de réorientation

---

## Personas

| Persona | Profil | Enjeu principal |
|---|---|---|
| **Lycéen** | En fin de Terminale, cherche un Bachelor | Simplicité, rassurant, mobile |
| **Parent d'élève** | Candidate pour son enfant | Clarté des infos, confiance, desktop |
| **Étudiant Licence** | Cherche un Master Bac+5 | Comparaison de formations, rapidité |
| **Professionnel** | Reprise ou approfondissement d'études | Alternance, flexibilité, mobile→desktop |

---

## Contraintes & scope

- **Stack technique** : non définie — à compléter ultérieurement
- **Outil de paiement** : non défini — à compléter ultérieurement
- **Parcours d'inscription post-admission** : hors scope v1 (à traiter dans une v2)
- **Responsive** : mobile-first obligatoire (la majorité des candidatures démarrent sur mobile)

---

## Vocabulaire métier (à réutiliser systématiquement)

- **Candidature** (pas "dossier de candidature" seul)
- **Prospect** → devient **Candidat** après validation du dossier par le call center
- **Rythme** : Initial ou Alternance (pas "temps plein" ou "apprentissage")
- **Niveau** : Bac, Bac+2/3 (Bachelor), Bac+5 (Master/Mastère)
- **Campus** (pas "site" ou "établissement")
- **Rendez-vous d'admission** (pas "entretien" seul)
- **Frais de candidature** (pas "frais de dossier")
- **Mon compte candidat** (nom exact de l'espace personnel)
