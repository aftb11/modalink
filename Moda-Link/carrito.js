let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const contenedor = document.getElementById("carrito-container");
const total = document.getElementById("total");

function mostrarCarrito() {
  contenedor.innerHTML = "";

  if (carrito.length === 0) {
    contenedor.innerHTML = "<p style='text-align:center;'>Tu carrito está vacío 🛍️</p>";
    total.innerHTML = "";
    return;
  }

  let totalCompra = 0;

  carrito.forEach((producto, index) => {
    totalCompra += producto.precio;

    const card = document.createElement("div");
    card.className = "card";
    card.style.textAlign = "center";
    card.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}" class="producto-img">
      <h3>${producto.nombre}</h3>
      <p>$${producto.precio}</p>
      <button onclick="eliminarProducto(${index})" class="btn-eliminar">Eliminar</button>
    `;
    contenedor.appendChild(card);
  });

  total.innerHTML = `<h3 style="text-align:center;">Total: $${totalCompra}</h3>`;
}

function eliminarProducto(index) {
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

function finalizarCompra() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío 🛒");
    return;
  }

  // Guardar el carrito temporalmente antes del pago
  localStorage.setItem("carritoTemporal", JSON.stringify(carrito));
  carrito = [];
  localStorage.setItem("carrito", JSON.stringify(carrito));
  window.location.href = "pago.html";
}

mostrarCarrito();
