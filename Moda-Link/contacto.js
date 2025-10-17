// contacto.js - Manejo del formulario de contacto

const formContacto = document.getElementById("contactForm");
const confirmacion = document.getElementById("confirmacion");

if (formContacto) {
  formContacto.addEventListener("submit", function (e) {
    e.preventDefault();

    // Obtener datos del formulario
    const nombre = document.getElementById("nombre").value.trim();
     const telefono = document.getElementById("telefono").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !email || !mensaje) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    // Guardar mensaje en localStorage (simulación de bandeja de entrada)
    const mensajes = JSON.parse(localStorage.getItem("mensajes")) || [];
    mensajes.push({
      nombre,
      email,
      telefono,
      mensaje,
      fecha: new Date().toLocaleString()
    });
    localStorage.setItem("mensajes", JSON.stringify(mensajes));

    // Mostrar confirmación
    confirmacion.style.display = "block";

    // Limpiar formulario
    formContacto.reset();

    // Ocultar confirmación después de 10 segundos
    setTimeout(() => {
      confirmacion.style.display = "none";
    }, 3000);
  });
}
