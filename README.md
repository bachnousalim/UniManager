# UniManager

Application Angular 19 standalone pour la gestion d'universite : authentification simulee, dashboard, CRUD etudiants/professeurs/modules, gestion des notes, profil, emploi du temps et JSON Server.

## Installation

```bash
npm install
```

## Lancer l'API fake backend

```bash
npm run api
```

API disponible sur `http://localhost:3000`.

## Lancer Angular

Dans un autre terminal :

```bash
npm start
```

Application disponible sur `http://localhost:4200`.

## Lancer les deux serveurs ensemble

```bash
npm run dev
```

## Comptes de demonstration

Tous les comptes utilisent le mot de passe `password`.

| Role | Email |
| --- | --- |
| admin | `admin@unimanager.ma` |
| professeur | `professeur@unimanager.ma` |
| etudiant | `etudiant@unimanager.ma` |

## Structure

```text
src/app/
├── core/
│   ├── guards/
│   ├── interceptors/
│   └── services/
├── shared/
│   ├── components/
│   └── models/
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── students/
│   ├── teachers/
│   ├── modules/
│   ├── grades/
│   └── schedule/
└── layouts/
```

## Build

```bash
npm run build
```
