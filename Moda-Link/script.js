const productos = [
  {
    nombre: "Camiseta Blanca",
    precio: 55000,
    categoria: "camisetas",
    imagen: "assets/camiseta-blanca.jpg"
  },
  {
    nombre: "Jean Azul",
    precio: 80000,
    categoria: "jeans",
    imagen: "assets/jean-azul.jpg"
  },
  {
    nombre: "Chaqueta Negra",
    precio: 120000,
    categoria: "chaquetas",
    imagen: "assets/chaqueta-negra.jpg"
  },
  {
    nombre: "Camiseta Negra",
    precio: 55000,
    categoria: "camisetas",
    imagen: "assets/camiseta-negra.jpg"
  }
];

const contenedor = document.getElementById("productos");
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function mostrarProductos(lista) {
  contenedor.innerHTML = "";
  lista.forEach((producto, index) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}" class="producto-img">
      <h3>${producto.nombre}</h3>
      <p>$${producto.precio}</p>
      <button onclick="agregarAlCarrito(${index})">Agregar</button>
    `;
    contenedor.appendChild(card);
  });
}

function filtrar(categoria) {
  categoria = categoria.toLowerCase();
  if (categoria === "todos") {
    mostrarProductos(productos);
  } else {
    const filtrados = productos.filter(p => p.categoria === categoria);
    mostrarProductos(filtrados);
  }
}

function agregarAlCarrito(index) {
  const producto = productos[index];
  carrito.push(producto);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  actualizarCarrito();
  alert(`${producto.nombre} agregado al carrito`);
}

function actualizarCarrito() {
  const cantidad = carrito.length;
  document.getElementById("cantidad-carrito").textContent = cantidad;
}

document.addEventListener("DOMContentLoaded", () => {
  mostrarProductos(productos);
  actualizarCarrito();
});
