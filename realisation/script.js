const container = document.getElementById("produits");
const searchInput = document.getElementById("search");
const prixMinInput = document.getElementById("prixMin");
const prixMaxInput = document.getElementById("prixMax");

let produits = [];

async function chargerProduits() {
  const res = await fetch("https://fakestoreapi.com/products");
  produits = await res.json();
  afficherProduits(produits);
}

function afficherProduits(liste) {
  container.innerHTML = "";
  liste.forEach(p => {
    const carte = document.createElement("div");
    carte.className = "carte";
    carte.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>${p.price} €</p>
    `;
    container.appendChild(carte);
  });
}

function filtrer() {
  let resultat = produits.filter(p =>
    p.title.toLowerCase().includes(searchInput.value.toLowerCase())
  );

  const prixMin = parseFloat(prixMinInput.value);
  const prixMax = parseFloat(prixMaxInput.value);

  if (!isNaN(prixMin)) {
    resultat = resultat.filter(p => p.price >= prixMin);
  }
  if (!isNaN(prixMax)) {
    resultat = resultat.filter(p => p.price <= prixMax);
  }

  afficherProduits(resultat);
}

searchInput.addEventListener("input", filtrer);
prixMinInput.addEventListener("input", filtrer);
prixMaxInput.addEventListener("input", filtrer);

chargerProduits();

