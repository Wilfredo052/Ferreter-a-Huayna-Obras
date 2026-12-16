/* ==========================================================================
   MAIN.JS - Componentes interactivos del DOM (Requisito R10)
   - Acordeón de preguntas frecuentes (faq.html)
   - Carrusel de testimonios (testimonios.html)
   - Lightbox de galería con navegación por teclado (galeria.html)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    iniciarAcordeonFAQ();
    iniciarCarruselTestimonios();
    iniciarLightboxGaleria();
});

/* 1. ACORDEÓN DE PREGUNTAS FRECUENTES */
function iniciarAcordeonFAQ() {
    const botones = document.querySelectorAll(".faq-trigger");
    if (!botones.length) return;

    botones.forEach((boton) => {
        boton.addEventListener("click", () => {
            const panelId = boton.getAttribute("aria-controls");
            const panel = document.getElementById(panelId);
            const estaAbierto = boton.getAttribute("aria-expanded") === "true";

            // Cerrar todos los paneles primero para mantener orden visual
            botones.forEach((b) => {
                b.setAttribute("aria-expanded", "false");
                const icono = b.querySelector("span[aria-hidden='true']");
                if (icono) icono.textContent = "+";
                const p = document.getElementById(b.getAttribute("aria-controls"));
                if (p) p.classList.add("d-none");
            });

            // Abrir el seleccionado si estaba cerrado
            if (!estaAbierto && panel) {
                boton.setAttribute("aria-expanded", "true");
                const icono = boton.querySelector("span[aria-hidden='true']");
                if (icono) icono.textContent = "−";
                panel.classList.remove("d-none");
            }
        });
    });
}

/* 2. CARRUSEL DE TESTIMONIOS */
function iniciarCarruselTestimonios() {
    const slides = document.querySelectorAll(".testimonio-slide");
    const btnPrev = document.getElementById("btn-testimonio-prev");
    const btnNext = document.getElementById("btn-testimonio-next");
    const indicador = document.getElementById("indicador-testimonio");

    if (!slides.length || !btnPrev || !btnNext) return;

    let indiceActual = 0;

    function mostrarSlide(indice) {
        slides.forEach((slide, i) => {
            slide.classList.toggle("d-none", i !== indice);
        });
        if (indicador) {
            indicador.textContent = `Testimonio ${indice + 1} de ${slides.length}`;
        }
    }

    btnPrev.addEventListener("click", () => {
        indiceActual = (indiceActual - 1 + slides.length) % slides.length;
        mostrarSlide(indiceActual);
    });

    btnNext.addEventListener("click", () => {
        indiceActual = (indiceActual + 1) % slides.length;
        mostrarSlide(indiceActual);
    });
}

/* 3. LIGHTBOX DE GALERÍA ACCESIBLE CON TECLADO */
function iniciarLightboxGaleria() {
    const items = Array.from(document.querySelectorAll(".galeria-item"));
    const lightbox = document.getElementById("lightbox");
    const imgLightbox = document.getElementById("lightbox-img");
    const tituloLightbox = document.getElementById("lightbox-titulo");
    const contadorLightbox = document.getElementById("lightbox-contador");
    const btnCerrar = document.getElementById("lightbox-cerrar");
    const btnPrev = document.getElementById("lightbox-prev");
    const btnNext = document.getElementById("lightbox-next");

    if (!items.length || !lightbox) return;

    let indiceActual = 0;
    let ultimoElementoFoco = null;

    function actualizarLightbox(indice) {
        const item = items[indice];
        const imgMini = item.querySelector("img");
        imgLightbox.src = item.dataset.src;
        imgLightbox.alt = imgMini ? imgMini.alt : item.dataset.titulo;
        tituloLightbox.textContent = item.dataset.titulo;
        contadorLightbox.textContent = `${indice + 1} / ${items.length}`;
    }

    function abrirLightbox(indice) {
        ultimoElementoFoco = document.activeElement;
        indiceActual = indice;
        actualizarLightbox(indiceActual);
        lightbox.classList.add("abierto");
        btnCerrar.focus();
    }

    function cerrarLightbox() {
        lightbox.classList.remove("abierto");
        if (ultimoElementoFoco) ultimoElementoFoco.focus();
    }

    items.forEach((item, idx) => {
        item.addEventListener("click", () => abrirLightbox(idx));
    });

    btnCerrar.addEventListener("click", cerrarLightbox);

    btnPrev.addEventListener("click", () => {
        indiceActual = (indiceActual - 1 + items.length) % items.length;
        actualizarLightbox(indiceActual);
    });

    btnNext.addEventListener("click", () => {
        indiceActual = (indiceActual + 1) % items.length;
        actualizarLightbox(indiceActual);
    });

    // Cerrar al hacer clic fuera del cuadro
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) cerrarLightbox();
    });

    // Navegación por teclado (Esc, Flecha Izquierda, Flecha Derecha)
    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("abierto")) return;
        if (e.key === "Escape") cerrarLightbox();
        if (e.key === "ArrowLeft") btnPrev.click();
        if (e.key === "ArrowRight") btnNext.click();
    });
}