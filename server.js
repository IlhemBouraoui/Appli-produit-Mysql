require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

 
app.use(express.json());
app.use(express.static("public"));

// Import de la connexion MySQL (pool) depuis db.js
const pool = require("./db");


// Route POST MySQL : enregistre un produit 
app.post("/api/products", async (req, res) => {
  try {
    const { name, price, category, stock } = req.body;

    // Valide même si stock = 0
    if (!name || price == null || !category || stock == null) {
      return res.status(400).json({ message: "Champs obligatoires" });
    }

    const [result] = await pool.query(
      "INSERT INTO product (name, price, category, stock) VALUES (?, ?, ?, ?)",
      [name, Number(price), category, Number(stock)]
    );

    res.status(201).json({ message: "Produit enregistré dans MySQL", id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});


// Route Get MySQL : afficher la liste des produits depuis la base de données
app.get("/api/products", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM product ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
});


// On démarre le serveur 

app.listen(PORT, () => {
    console.log(`Serveur démarré : http://localhost:${PORT}`);
  
});
