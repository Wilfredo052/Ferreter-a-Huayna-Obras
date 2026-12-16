# Ferretería Huayna Obras — Sitio Web Corporativo y Catálogo

Proyecto final de la unidad didáctica **Desarrollo Web I** (IESTP Público «María Rosario Araoz Pinto», Programa de Estudios de Desarrollo de Sistemas de Información).

- **Estudiante:** Wilfredo Vargas
- **Docente:** Mag. Charles García Donayres
- **Empresa (ficticia):** Ferretería Huayna Obras — Huancayo, Junín
- **Sitio desplegado:** *(Colocar aquí la URL pública HTTPS tras el despliegue)*

## 1. Descripción del proyecto
Sitio web estático responsivo de 7 páginas desarrollado con enfoque *mobile-first* (puntos de quiebre en 320 px, 768 px y 1024 px). Permite a maestros de obra y familias consultar el catálogo dinámico de materiales de construcción, calcular ladrillos y bolsas de cemento mediante una calculadora interactiva y solicitar cotizaciones con validación en navegador.

## 2. Estructura del repositorio
- `index.html`: Portada con hero, 4 categorías, productos destacados y llamada a la acción.
- `nosotros.html`: Historia desde 2008, almacén propio y política de reparto en Huancayo.
- `catalogo.html`: Catálogo dinámico cargado desde `data/productos.json` (12 ítems), filtro por categoría, buscador y Calculadora de Materiales para Muros.
- `galeria.html`: Mosaico CSS Grid con 8 fotografías referenciales y visor Lightbox navegable por teclado.
- `testimonios.html`: Carrusel accesible con 4 testimonios rotulados como ejemplo ficticio.
- `faq.html`: Acordeón accesible con 6 preguntas frecuentes.
- `contacto.html`: Formulario con validaciones nativas y Regex (DNI/RUC, celular peruano de 9 dígitos, fecha >= hoy).
- `css/styles.css`: Variables CSS de marca, tipografías web, Flexbox y CSS Grid.
- `js/`: Lógica modular en JavaScript (`main.js`, `catalogo.js`, `calculadora.js`, `validacion.js`).

## 3. Declaración de uso ético de Inteligencia Artificial (Requisito R13)
En cumplimiento de las normas académicas del curso, se declara el uso de un asistente de Inteligencia Artificial (Gemini) como herramienta de apoyo durante el desarrollo:
- **Áreas asistidas:** Estructuración inicial de plantillas HTML5 semánticas, generación de reglas CSS responsivas, redacción de descripciones técnicas de los 12 ítems en `productos.json`, y apoyo en scripts de automatización para optimización de imágenes en formato WebP.
- **Verificación y correcciones humanas:**
  1. Se revisó y ajustó la paleta de colores y tamaños de fuente para cumplir el contraste mínimo WCAG AA (4,5:1).
  2. Se validó que la lógica de la calculadora (`calcularMaterialesMuro`) funcionara como función pura separada del DOM con el margen de desperdicio del 5% y precios exactos del catálogo.
  3. Se auditó que ninguna fotografía o testimonio se presentara como real, añadiendo rótulos explícitos de *«ilustración de referencia»* y *«testimonio de ejemplo (ficticio)»*.
  4. Se verificaron y reemplazaron imágenes que no coincidían con la descripción técnica del material.

## 4. Créditos de recursos y licencias
- **Framework CSS:** Bootstrap 5.3 (Licencia MIT).
- **Tipografías:** Barlow Condensed y Roboto vía Google Fonts (Open Font License).
- **Imágenes:** Fotografías de referencia obtenidas de Unsplash, Pexels y Wikimedia Commons bajo licencias libres (CC0 / CC BY-SA), optimizadas a formato WebP.