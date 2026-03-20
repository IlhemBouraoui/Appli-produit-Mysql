const mysql = require("mysql2/promise");

// createPool permet de gérer plusieurs connexions automatiquement
// On exporte pool pour l'utiliser dans app.js
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

module.exports = pool;
