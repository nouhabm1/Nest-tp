# Gestion Etudiants / Cours (NestJS + TypeORM + SQLite + Swagger)

Relation many-to-many transformee :
Etudiant (1) --- (N) CoursEtudiant [date] (N) --- (1) Cours

## Lancer
    npm install
    npm run start:dev

- Swagger (interface de test) : http://localhost:3000/api   (la racine / y redirige)
- Base de donnees : fichier database.sqlite (cree automatiquement)

## Routes
Etudiants    : POST/GET /etudiants, GET/PATCH/DELETE /etudiants/:id
Cours        : POST/GET /cours, GET/PATCH/DELETE /cours/:id
Inscriptions : POST/GET /cours-etudiant, GET /cours-etudiant/etudiant/:id,
               GET /cours-etudiant/cours/:id, PATCH/DELETE /cours-etudiant/:id
