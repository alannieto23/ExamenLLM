const searchId = document.getElementById("search");
const gridTag = document.querySelector(".grid-figures");
const orderInformation = document.getElementById("orderFilter");

let figureJSON = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const getFigures = async () => {
  const response = await fetch("./data/figure.json");
  const data = await response.json();
  return data;
};

const renderCharacters = (figures) => {
  gridTag.innerHTML = "";

  figures.forEach((e) => {
    let template = `
      <article class="card shadow-sm bg-light">

        <img src="./img/${e.image}" class="card-img-top" alt="${e.name}" />

        <div class="card-body">
          <h5 class="card-title">
            <a href="detail.html">${e.name}</a>
          </h5>

          <p class="card-text">The best figure.</p>

          <hr>

          <p class="card-text price">${e.preu}</p>

          <button class="btn btn-primary add-cart" data-id="${e.id}">
            Añadir carrito
          </button>
        </div>

      </article>
    `;

    gridTag.innerHTML += template;
  });
};

const filterCharacters = () => {
  const textoBusqueda = searchId.value.toUpperCase();

  if (textoBusqueda === "") {
    renderCharacters(figureJSON);
    return;
  }

  const nuevaLista = figureJSON.filter((e) => {
    const nombreNorm = e.name.toUpperCase();

    return nombreNorm.includes(textoBusqueda);
  });

  renderCharacters(nuevaLista);
};

const orderFigures = () => {
  let lista = [...figureJSON];

  if (orderInformation.value === "N") {
    lista.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (orderInformation.value === "P") {
    lista.sort((a, b) => parseFloat(a.preu) - parseFloat(b.preu));
  }

  renderCharacters(lista);
};

const addToCart = (id) => {
  const figura = figureJSON.find((f) => f.id == id);

  cart.push(figura);

  localStorage.setItem("cart", JSON.stringify(cart));

  console.log("Carrito:", cart);
};

gridTag.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-cart")) {
    const id = e.target.dataset.id;

    addToCart(id);
  }
});

searchId.addEventListener("input", filterCharacters);
orderInformation.addEventListener("change", orderFigures);

const init = async () => {
  figureJSON = await getFigures();

  renderCharacters(figureJSON);
};

init();
