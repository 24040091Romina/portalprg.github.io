function mostrar(ruta) {
    document.getElementById('contenido').innerHTML = `
        <iframe src="${ruta}" title="Programa"></iframe>
    `;
}

function inicio() {
    document.getElementById('contenido').innerHTML = `
        <h2>¡Bienvenido!</h2>
        <p>Has regresado a la página de inicio. Selecciona un programa para continuar.</p>
    `;
}

// --- Capitalizar el campo Nombre ---
document.addEventListener("DOMContentLoaded", function () {
    const nombreInput = document.getElementById("nombre");
    if (nombreInput) {
        nombreInput.addEventListener("blur", function () {
            this.value = this.value
                .toLowerCase()
                .replace(/\b\w/g, c => c.toUpperCase());
        });
    }

    // --- Validar que ID Empleado solo acepte letras y números ---
    const idEmpleadoInput = document.getElementById("idEmpleado");
    if (idEmpleadoInput) {
        idEmpleadoInput.addEventListener("input", function () {
            // Quita cualquier carácter que no sea letra o número
            this.value = this.value.replace(/[^a-zA-Z0-9]/g, "");
        });
    }
});
