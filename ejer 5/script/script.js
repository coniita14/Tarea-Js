function verificarClase() {
  const div = document.querySelector(".caja");

  if (div.classList.contains("activo")) {
    console.log('✅ El div ya tiene la clase "activo".');
  } else {
    console.log('⚠️ El div NO tiene la clase "activo".');
  }
}
