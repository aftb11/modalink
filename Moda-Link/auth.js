document.addEventListener("DOMContentLoaded", () => {
  const authLinks = document.getElementById("auth-links");
  const sesion = JSON.parse(localStorage.getItem("sesion"));

  if (sesion && sesion.logueado) {
    authLinks.innerHTML = `
      <span class="saludo">👋 Hola, ${sesion.nombre}</span>
      <a href="#" id="logout">Cerrar sesión</a>
      <div id="logout-msg" class="logout-msg"></div>
    `;

    document.getElementById("logout").addEventListener("click", (e) => {
      e.preventDefault();

      const msg = document.getElementById("logout-msg");
      msg.textContent = "👋 Sesión cerrada correctamente";
      msg.style.display = "block";

      setTimeout(() => {
        localStorage.removeItem("sesion");
        window.location.reload();
      }, 1500);
    });

  } else {
    authLinks.innerHTML = `
      <a href="registro.html">Registro</a>
      <a href="login.html">Login</a>
    `;
  }
});
