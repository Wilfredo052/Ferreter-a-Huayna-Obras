/* ==========================================================================
   VALIDACION.JS - Validación accesible con Regex (Requisito R09)
   Campos específicos Proyecto 5:
   - DNI (8 dígitos) o RUC (11 dígitos)
   - Celular de 9 dígitos que empieza con 9
   - Fecha de entrega no anterior a hoy
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-contacto");
    if (!form) return;

    const inputFecha = document.getElementById("fecha-entrega");
    const inputMateriales = document.getElementById("materiales");

    // Establecer fecha mínima nativa a hoy (formato YYYY-MM-DD)
    const hoyISO = obtenerFechaHoyISO();
    if (inputFecha) {
        inputFecha.setAttribute("min", hoyISO);
    }

    // Si viene un producto desde catalogo.html?producto=..., precargarlo
    const params = new URLSearchParams(window.location.search);
    const productoSeleccionado = params.get("producto");
    if (productoSeleccionado && inputMateriales) {
        inputMateriales.value = `Cotización de: ${productoSeleccionado}`;
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const esValido = validarFormularioContacto(form, hoyISO);

        if (esValido) {
            const confirmacion = document.getElementById("confirmacion-contacto");
            const nombreCliente = document.getElementById("nombre").value.trim();

            confirmacion.textContent = `¡Gracias, ${nombreCliente}! Tu solicitud de cotización simulada ha sido registrada correctamente. Un asesor de Ferretería Huayna Obras se comunicará contigo a la brevedad.`;
            confirmacion.classList.remove("d-none");
            form.reset();
            limpiarEstadosValidacion(form);
            confirmacion.focus();
        }
    });
});

function obtenerFechaHoyISO() {
    const ahora = new Date();
    const anio = ahora.getFullYear();
    const mes = String(ahora.getMonth() + 1).padStart(2, "0");
    const dia = String(ahora.getDate()).padStart(2, "0");
    return `${anio}-${mes}-${dia}`;
}

function validarFormularioContacto(form, hoyISO) {
    let valido = true;

    const nombre = document.getElementById("nombre");
    const documento = document.getElementById("documento");
    const celular = document.getElementById("celular");
    const distrito = document.getElementById("distrito");
    const fecha = document.getElementById("fecha-entrega");
    const materiales = document.getElementById("materiales");
    const mensaje = document.getElementById("mensaje");

    // Regex oficiales
    const regexDoc = /^(\d{8}|\d{11})$/;
    const regexCelular = /^9\d{8}$/;

    if (nombre.value.trim().length < 3) {
        marcarError(nombre, "error-nombre", "Ingresa tu nombre completo o razón social (mínimo 3 caracteres).");
        valido = false;
    } else {
        marcarValido(nombre, "error-nombre");
    }

    if (!regexDoc.test(documento.value.trim())) {
        marcarError(documento, "error-documento", "Ingresa un DNI válido de 8 dígitos o un RUC de 11 dígitos.");
        valido = false;
    } else {
        marcarValido(documento, "error-documento");
    }

    if (!regexCelular.test(celular.value.trim())) {
        marcarError(celular, "error-celular", "Ingresa un celular válido de 9 dígitos que empiece con 9.");
        valido = false;
    } else {
        marcarValido(celular, "error-celular");
    }

    if (!distrito.value) {
        marcarError(distrito, "error-distrito", "Selecciona el distrito de entrega en Huancayo.");
        valido = false;
    } else {
        marcarValido(distrito, "error-distrito");
    }

    if (!fecha.value || fecha.value < hoyISO) {
        marcarError(fecha, "error-fecha", "Selecciona una fecha de entrega igual o posterior a hoy.");
        valido = false;
    } else {
        marcarValido(fecha, "error-fecha");
    }

    if (materiales.value.trim().length < 5) {
        marcarError(materiales, "error-materiales", "Detalla al menos un material requerido.");
        valido = false;
    } else {
        marcarValido(materiales, "error-materiales");
    }

    if (mensaje.value.trim().length < 10) {
        marcarError(mensaje, "error-mensaje", "Escribe una breve indicación de acceso o referencia (mínimo 10 caracteres).");
        valido = false;
    } else {
        marcarValido(mensaje, "error-mensaje");
    }

    if (!valido) {
        const primerInvalido = form.querySelector(".is-invalid");
        if (primerInvalido) primerInvalido.focus();
    }

    return valido;
}

function marcarError(input, errorId, mensaje) {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
    const contenedorError = document.getElementById(errorId);
    if (contenedorError) contenedorError.textContent = mensaje;
}

function marcarValido(input, errorId) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    input.setAttribute("aria-invalid", "false");
    const contenedorError = document.getElementById(errorId);
    if (contenedorError) contenedorError.textContent = "";
}

function limpiarEstadosValidacion(form) {
    form.querySelectorAll(".is-valid, .is-invalid").forEach((el) => {
        el.classList.remove("is-valid", "is-invalid");
        el.removeAttribute("aria-invalid");
    });
}