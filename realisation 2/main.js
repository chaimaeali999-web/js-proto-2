const btn = document.querySelector(".search button");
const search = document.querySelector(".search input");

let products = [];

fetch("./data.json")
  .then(res => res.json())
  .then(data => {
    products = data.products;
    show(products);
  })
  .catch(err => console.error("Error loading data:", err));

function show(list) {
  const container = document.querySelector(".catalog");
  container.innerHTML = "";

  list.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.image}" width="100" height="100" alt="${p.name}">
      <h3>${p.name}</h3> 
      <p>${p.price} MAD</i></p>
    `;
    container.appendChild(div);
  });
}

btn.addEventListener("click", () => {
  const text = search.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(text));
  show(filtered);
});

search.addEventListener("keypress", e => {
  if (e.key === "Enter") btn.click();
});

  show(filtered);