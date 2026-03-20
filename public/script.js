// On récupère le formulaire et la zone de message
const form = document.getElementById("formProduct");
const msg = document.getElementById("msg");

// On écoute l'envoi du formulaire
form.addEventListener("submit", async function (event) {
  event.preventDefault();

  // Valeurs
  const nameInput = document.getElementById("name");
  const priceInput = document.getElementById("price");
  const categoryInput = document.getElementById("category");
  const stockInput = document.getElementById("stock");

  const name = nameInput.value.trim();
  const price = Number(priceInput.value);
  const category = categoryInput.value.trim();
  const stock = Number(stockInput.value);
  const created_at = new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"

  // Validation simple côté frontend
  if (!name || !category || Number.isNaN(price) || Number.isNaN(stock)) {
    msg.textContent = "Veuillez remplir tous les champs correctement.";
    return;
  }

  try {
    const response = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price, category, stock, created_at }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      msg.textContent = data.message || "Erreur lors de l'ajout du produit.";
      return;
    }

    msg.textContent = data.message || "Produit ajouté.";

    // Reset
    nameInput.value = "";
    priceInput.value = "";
    categoryInput.value = "";
    stockInput.value = "";
  } catch (err) {
    msg.textContent = "Erreur réseau. Vérifiez votre serveur.";
  }
});