document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const correo = document.getElementById("correo").value.trim();
    const password = document.getElementById("password").value.trim();

    // Obtener usuarios guardados
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Buscar usuario que coincida con correo y contraseña
    const usuarioGuardado = usuarios.find(
      (u) => u.correo === correo && u.password === password
    );

    if (usuarioGuardado) {
      // Guardar sesión
      localStorage.setItem(
        "sesion",
        JSON.stringify({
          logueado: true,
          nombre: usuarioGuardado.nombre,
        })
      );

      // Mensaje de éxito
      alert(`Inicio de sesión exitoso. Bienvenido/a, ${usuarioGuardado.nombre}!`);

      // Redirigir al inicio
      window.location.href = "index.html";
    } else {
      alert("Usuario o contraseña incorrectos. Intenta de nuevo.");
    }
  });
});
