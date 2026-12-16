/* ==========================================================================
   CATALOGO.JS - Consumo de JSON con fetch y filtrado dinámico (Requisito R11)
   Criterio C5: Renderizado seguro sin innerHTML con datos externos
   ========================================================================== */

let listaProductos = [];

document.addEventListener("DOMContentLoaded", () => {
    const contenedorDestacados = document.getElementById("contenedor-destacados");
    const contenedorCatalogo = document.getElementById("contenedor-catalogo");

    if (contenedorDestacados || contenedorCatalogo) {
        cargarProductosJSON(contenedorDestacados, contenedorCatalogo);
    }
});

async function cargarProductosJSON(contenedorDestacados, contenedorCatalogo) {
    const contador = document.getElementById("contador-resultados");

    try {
        const respuesta = await fetch("data/productos.json");
        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }
        listaProductos = await respuesta.json();

        // Si estamos en index.html, renderizar los destacados
        if (contenedorDestacados) {
            const destacados = listaProductos.filter((p) => p.destacado);
            renderizarTarjetas(destacados, contenedorDestacados);
        }

        // Si estamos en catalogo.html, inicializar filtros y renderizar todo
        if (contenedorCatalogo) {
            aplicarFiltroDesdeURL();
            configurarControlesFiltro(contenedorCatalogo, contador);
            filtrarYRenderizar(contenedorCatalogo, contador);
        }
    } catch (error) {
        console.error("Error al cargar productos.json:", error);
        const destino = contenedorCatalogo || contenedorDestacados;
        if (destino) {
            destino.textContent = "No se pudieron cargar los materiales en este momento. Verifica que estés ejecutando el sitio con un servidor local (Live Server).";
        }
        if (contador) contador.textContent = "Error de carga.";
    }
}

function aplicarFiltroDesdeURL() {
    const params = new URLSearchParams(window.location.search);
    const categoriaURL = params.get("categoria");
    const selectCategoria = document.getElementById("filtro-categoria");

    if (categoriaURL && selectCategoria) {
        const existeOpcion = Array.from(selectCategoria.options).some(
            (opt) => opt.value === categoriaURL
        );
        if (existeOpcion) {
            selectCategoria.value = categoriaURL;
        }
    }
}

function configurarControlesFiltro(contenedor, contador) {
    const selectCategoria = document.getElementById("filtro-categoria");
    const inputBuscador = document.getElementById("buscador-producto");
    const btnLimpiar = document.getElementById("btn-limpiar-filtros");

    if (selectCategoria) {
        selectCategoria.addEventListener("change", () => filtrarYRenderizar(contenedor, contador));
    }
    if (inputBuscador) {
        inputBuscador.addEventListener("input", () => filtrarYRenderizar(contenedor, contador));
    }
    if (btnLimpiar) {
        btnLimpiar.addEventListener("click", () => {
            if (selectCategoria) selectCategoria.value = "todas";
            if (inputBuscador) inputBuscador.value = "";
            filtrarYRenderizar(contenedor, contador);
        });
    }
}

function filtrarYRenderizar(contenedor, contador) {
    const selectCategoria = document.getElementById("filtro-categoria");
    const inputBuscador = document.getElementById("buscador-producto");

    const categoria = selectCategoria ? selectCategoria.value : "todas";
    const termino = inputBuscador ? inputBuscador.value.trim().toLowerCase() : "";

    const filtrados = listaProductos.filter((prod) => {
        const coincideCategoria = categoria === "todas" || prod.categoria === categoria;
        const coincideTexto =
            prod.nombre.toLowerCase().includes(termino) ||
            prod.descripcion.toLowerCase().includes(termino);
        return coincideCategoria && coincideTexto;
    });

    if (contador) {
        contador.textContent = `Mostrando ${filtrados.length} de ${listaProductos.length} materiales disponibles`;
    }

    renderizarTarjetas(filtrados, contenedor);
}

function renderizarTarjetas(productos, contenedor) {
    contenedor.replaceChildren();

    if (productos.length === 0) {
        const aviso = document.createElement("p");
        aviso.className = "text-muted";
        aviso.textContent = "No se encontraron materiales que coincidan con tu búsqueda.";
        contenedor.appendChild(aviso);
        return;
    }

    productos.forEach((prod) => {
        const article = document.createElement("article");
        article.className = "huayna-card";

        const bar = document.createElement("div");
        bar.className = "huayna-card-header-bar";

        const img = document.createElement("img");
        img.className = "huayna-card-img";
        img.src = prod.imagen;
        img.alt = prod.alt;
        img.loading = "lazy";

        const body = document.createElement("div");
        body.className = "huayna-card-body";

        const badge = document.createElement("span");
        badge.className = "badge-categoria";
        badge.textContent = prod.categoria;

        const titulo = document.createElement("h3");
        titulo.className = "h5 mb-2";
        titulo.textContent = prod.nombre;

        const desc = document.createElement("p");
        desc.className = "text-muted small mb-3";
        desc.textContent = prod.descripcion;

        const footer = document.createElement("div");
        footer.className = "huayna-card-footer";

        const precio = document.createElement("span");
        precio.className = "precio-tag";
        precio.textContent = `S/ ${prod.precio.toFixed(2)} / ${prod.unidad}`;

        const enlaceCotizar = document.createElement("a");
        enlaceCotizar.className = "btn btn-sm btn-huayna-primary";
        enlaceCotizar.href = `contacto.html?producto=${encodeURIComponent(prod.nombre)}`;
        enlaceCotizar.textContent = "Cotizar";

        footer.append(precio, enlaceCotizar);
        body.append(badge, titulo, desc, footer);
        article.append(bar, img, body);
        contenedor.appendChild(article);
    });
}