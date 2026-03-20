// Bouton "Charger produits"
const btnLoad = document.getElementById("btnLoad");

// Span qui affiche le nombre de produits
const countSpan = document.getElementById("count");

// Div où on affichera les produits
const productsDiv = document.getElementById("products");

btnLoad.onclick = async function () {
  productsDiv.textContent = "Chargement...";
  countSpan.textContent = "0";

  let response;
  try {
    response = await fetch("/api/products");
  } catch (e) {
    productsDiv.textContent = "Erreur réseau (serveur non joignable).";
    console.log("Fetch error:", e);
    return;
  }

  console.log("Status:", response.status);

  if (!response.ok) {
    const txt = await response.text().catch(() => "");
    productsDiv.textContent = "Erreur serveur : " + response.status;
    console.log("Server error body:", txt);
    return;
  }

  const products = await response.json();

  productsDiv.innerHTML = "";
  countSpan.textContent = String(products.length);

  if (products.length === 0) {
    productsDiv.textContent = "Aucun produit pour le moment.";
    return;
  }

  for (let i = 0; i < products.length; i++) {
    const p = products[i];

    const card = document.createElement("div");
    card.style.border = "1px solid #ccc";
    card.style.padding = "10px";
    card.style.margin = "10px 0";
    card.style.borderRadius = "8px";

    const h3 = document.createElement("h3");
    h3.textContent = p.name ?? "";
    h3.style.margin = "0 0 8px 0";

    const pPrice = document.createElement("p");
    // MySQL renvoie souvent DECIMAL en string -> on force Number
    const priceNum = Number(p.price);
    const priceText = Number.isFinite(priceNum) ? priceNum.toFixed(2) : (p.price ?? "");
    pPrice.textContent = "Prix : " + priceText + " $";
    pPrice.style.margin = "4px 0";

    const pCategory = document.createElement("p");
    pCategory.textContent = "Catégorie : " + (p.category ?? "");
    pCategory.style.margin = "4px 0";

    const pStock = document.createElement("p");
    pStock.textContent = "Stock : " + (p.stock ?? "");
    pStock.style.margin = "4px 0";

    const pDate = document.createElement("p");
    // created_at peut être string "YYYY-MM-DD" ou un objet Date
    let dateText = "";
    if (p.created_at instanceof Date) {
      dateText = p.created_at.toISOString().slice(0, 10);
    } else {
      dateText = p.created_at ?? "";
    }
    pDate.textContent = "Créé le : " + dateText;
    pDate.style.margin = "4px 0";

    const smallId = document.createElement("small");
    smallId.textContent = "ID : " + (p.id ?? "");
    smallId.style.display = "block";
    smallId.style.marginTop = "6px";
    smallId.style.color = "#666";

    card.appendChild(h3);
    card.appendChild(pPrice);
    card.appendChild(pCategory);
    card.appendChild(pStock);
    card.appendChild(pDate);
    card.appendChild(smallId);

    productsDiv.appendChild(card);
  }
};