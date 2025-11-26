"use strict";

document.getElementById('contactoForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const fecha = document.getElementById('fecha').value;
  const mensaje = document.getElementById('mensaje').value.trim();

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const telefonoValido = /^\d+$/.test(telefono);

  if (!nombre || !emailValido || !telefonoValido || !fecha || !mensaje) {
    alert('Por favor, completá correctamente todos los campos.');
    return;
  }

  alert('¡Mensaje enviado con éxito!');
  this.reset();
});