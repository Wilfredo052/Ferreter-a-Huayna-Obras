/* ==========================================================================
   CALCULADORA.JS - Funcionalidad propia del Proyecto 5 (Requisito R17)
   Criterios de aceptación:
   1. Fórmulas y rendimientos en un objeto de configuración separado.
   2. Margen de desperdicio configurable (5%).
   3. Lógica en funciones puras separadas del DOM.
   4. Resultado accesible con aviso de estimación referencial.
   ========================================================================== */

const CONFIG_MUROS = {
    margenDesperdicio: 0.05, // 5% configurable
    precioBolsaCemento: 31.00, // Precio catálogo (Cemento Portland 42.5 kg)
    tiposLadrillo: {
        kingkong_soga: {
            nombre: "Ladrillo King Kong 18 huecos (Asentado de soga)",
            ladrillosPorM2: 39,
            bolsasCementoPorM2: 0.28,
            precioPorUnidad: 1.05 // S/ 1,050 el millar -> S/ 1.05 c/u
        },
        kingkong_cabeza: {
            nombre: "Ladrillo King Kong 18 huecos (Asentado de cabeza)",
            ladrillosPorM2: 68,
            bolsasCementoPorM2: 0.52,
            precioPorUnidad: 1.05
        },
        pandereta_soga: {
            nombre: "Ladrillo Pandereta (Tabiquería de soga)",
            ladrillosPorM2: 36,
            bolsasCementoPorM2: 0.24,
            precioPorUnidad: 0.85 // Precio referencial tabiquería
        }
    }
};

/**
 * Función pura que calcula materiales y costo referencial de un muro.
 * No depende del DOM y puede probarse unitariamente.
 */
function calcularMaterialesMuro(areaM2, tipoClave, config = CONFIG_MUROS) {
    if (typeof areaM2 !== "number" || Number.isNaN(areaM2) || areaM2 <= 0) {
        throw new Error("El área del muro debe ser un número mayor a 0.");
    }

    const especificaciones = config.tiposLadrillo[tipoClave];
    if (!especificaciones) {
        throw new Error("El tipo de ladrillo seleccionado no es válido.");
    }

    const factorDesperdicio = 1 + config.margenDesperdicio;

    const cantidadLadrillos = Math.ceil(
        areaM2 * especificaciones.ladrillosPorM2 * factorDesperdicio
    );
    const bolsasCemento = Math.ceil(
        areaM2 * especificaciones.bolsasCementoPorM2 * factorDesperdicio
    );

    const costoLadrillos = Number(
        (cantidadLadrillos * especificaciones.precioPorUnidad).toFixed(2)
    );
    const costoCemento = Number(
        (bolsasCemento * config.precioBolsaCemento).toFixed(2)
    );
    const costoTotal = Number((costoLadrillos + costoCemento).toFixed(2));

    return {
        areaM2,
        tipoNombre: especificaciones.nombre,
        porcentajeDesperdicio: Math.round(config.margenDesperdicio * 100),
        cantidadLadrillos,
        bolsasCemento,
        costoLadrillos,
        costoCemento,
        costoTotal
    };
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-calculadora");
    const inputArea = document.getElementById("area-muro");
    const selectTipo = document.getElementById("tipo-ladrillo");
    const contenedorResultado = document.getElementById("resultado-calculadora");

    if (!form || !contenedorResultado) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const area = parseFloat(inputArea.value);
        const tipo = selectTipo.value;

        contenedorResultado.replaceChildren();

        try {
            const res = calcularMaterialesMuro(area, tipo);

            const titulo = document.createElement("h3");
            titulo.className = "h5 mb-2";
            titulo.textContent = `Estimado para ${res.areaM2} m² — ${res.tipoNombre}`;

            const lista = document.createElement("ul");
            lista.className = "mb-3";

            const itemLadrillos = document.createElement("li");
            itemLadrillos.textContent = `Ladrillos necesarios (incluye ${res.porcentajeDesperdicio}% de desperdicio): ${res.cantidadLadrillos} unidades (aprox. S/ ${res.costoLadrillos.toFixed(2)})`;

            const itemCemento = document.createElement("li");
            itemCemento.textContent = `Cemento Portland 42.5 kg (mortero de asentado): ${res.bolsasCemento} bolsas (aprox. S/ ${res.costoCemento.toFixed(2)})`;

            const itemTotal = document.createElement("li");
            itemTotal.className = "fw-bold mt-1";
            itemTotal.textContent = `Costo total aproximado en materiales: S/ ${res.costoTotal.toFixed(2)}`;

            lista.append(itemLadrillos, itemCemento, itemTotal);

            const aviso = document.createElement("p");
            aviso.className = "small text-muted mb-0";
            aviso.textContent =
                "Nota: Este cálculo es una estimación referencial y puede variar según el espesor de junta y condiciones de obra.";

            contenedorResultado.append(titulo, lista, aviso);
        } catch (error) {
            const msgError = document.createElement("p");
            msgError.className = "text-danger fw-bold mb-0";
            msgError.textContent = error.message;
            contenedorResultado.appendChild(msgError);
            inputArea.focus();
        }
    });
});