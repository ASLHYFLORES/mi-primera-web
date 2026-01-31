// 1. Botón de Alerta Personalizada
document.getElementById('btnAlerta').addEventListener('click', function() {
    alert('¡Hola! Esta es una alerta personalizada usando JavaScript y Bootstrap.');
});

// 2. Validación del Formulario
const formulario = document.getElementById('formularioContacto');

formulario.addEventListener('submit', function(event) {
    // Si el formulario no es válido, detenemos el envío
    if (!formulario.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
    } else {
        event.preventDefault();
        alert('¡Formulario enviado con éxito!');
        formulario.reset();
        formulario.classList.remove('was-validated');
        return;
    }

    // Añadimos la clase de Bootstrap para mostrar los errores visualmente
    formulario.classList.add('was-validated');
}, false);