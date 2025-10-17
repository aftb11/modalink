document.getElementById("registroForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!nombre || !correo || !password) {
    alert("Por favor completa todos los campos.");
    return;
  }

  // Validar formato del correo
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexCorreo.test(correo)) {
    alert("Por favor ingresa un correo válido.");
    return;
  }

  // Validar longitud mínima de contraseña
  if (password.length < 6) {
    alert("La contraseña debe tener al menos 6 caracteres.");
    return;
  }

  // Guardar usuario en localStorage
  const usuario = { nombre, correo, password };
  localStorage.setItem("usuario", JSON.stringify(usuario));

  document.getElementById("mensaje").style.color = "green";
  document.getElementById("mensaje").textContent = "¡Registro exitoso!";
  document.getElementById("registroForm").reset();
});
