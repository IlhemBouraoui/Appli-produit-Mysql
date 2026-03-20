# Boutique – API Produits (Express + MySQL)

Ce mini-projet permet :
- d’ajouter des produits dans une base **MySQL** via une route **POST** `/api/products`
- d’afficher la liste des produits via une route **GET** `/api/products`

## 1) Prérequis
- **Node.js** (et npm)
- **MySQL** (Workbench ou ligne de commande)
- Un utilisateur MySQL avec accès (ex. `root`)

## 2) Créer la base de données et la table

Avant de lancer le serveur, il faut créer la base **`boutique`** et la table **`product`**.

Exécute ce script SQL dans MySQL (Workbench ou terminal) :

```sql
CREATE DATABASE boutique;
USE boutique;

CREATE TABLE product (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  category VARCHAR(100) NOT NULL,
  stock INT UNSIGNED NOT NULL DEFAULT 0,
  created_at DATE NOT NULL DEFAULT (CURRENT_DATE),
  PRIMARY KEY (id)
);
```

> La colonne `created_at` est de type **DATE** (format `YYYY-MM-DD`) et est remplie automatiquement par MySQL.

## 3) Installer les dépendances Node.js

Dans le dossier du projet :

```bash
npm install
```

Si tu n’as pas encore installé le driver MySQL :

```bash
npm i mysql2
```

## 4) Configurer la connexion MySQL (`db.js`)

Vérifie que ton fichier `db.js` pointe bien vers la base **`boutique`** :

```js
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "TON_MOT_DE_PASSE",
  database: "boutique",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = pool;
```

## 5) Démarrer le serveur

```bash
node server.js
```

Le serveur démarre sur :
- `http://localhost:3000`

## 6) Tester rapidement

### Tester l’API (GET)
Ouvre dans le navigateur :
- `http://localhost:3000/api/products`

Tu dois voir soit :
- `[]` (si aucun produit)
- ou une liste JSON de produits

### Tester l’interface (pages HTML)
Assure-toi que tes fichiers HTML/JS sont dans le dossier **`public/`**, puis ouvre :
- `http://localhost:3000/liste.html`

## 7) Routes disponibles

- **GET** `/api/products`  
  Retourne la liste des produits au format JSON.

- **POST** `/api/products`  
  Ajoute un produit. Body JSON attendu :

```json
{
  "name": "Clavier",
  "price": 29.99,
  "category": "Informatique",
  "stock": 10
}
```

 `created_at` est géré automatiquement par MySQL (pas besoin de l’envoyer).
