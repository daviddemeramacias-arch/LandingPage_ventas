# Ventas y Locales · Landing Page

Landing page responsiva (mobile-first) para presentar **Ventas y Locales**, la plataforma de menú digital, pedidos online, delivery y punto de venta para restaurantes, cafés y negocios de comida. HTML5 semántico + CSS propio + JavaScript vanilla, sin build step. El cierre se hace por WhatsApp.

## Estructura

```text
Ventas y Locales/
├── index.html          # HTML semántico, SEO, Open Graph y secciones
├── styles.css          # Paleta, tipografía, animaciones y responsive
├── script.js           # CONFIG, WhatsApp, filtros de precio, contadores y formulario
├── README.md           # Esta guía
└── assets/
    └── images/         # 3 imágenes del demo + README con nombres y pesos
```

## Uso

Abre `index.html` directamente en el navegador o sírvelo con un servidor local:

```bash
python -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Configuración importante

En `script.js`, edita el objeto `CONFIG` al inicio del archivo:

- `businessName`: nombre del negocio (`Ventas y Locales`).
- `whatsappNumber`: número internacional sin `+` ni espacios. Por defecto `573001234567`, número de ejemplo; cámbialo por el real.
- `defaultMessage`: mensaje inicial para los botones generales.
- `PLAN_MESSAGES`: mensajes prellenados por plan (Básico, Pro, Delivery 360).

Todos los botones con `data-whatsapp-link` y `data-plan` actualizan su enlace automáticamente. El formulario de demo arma un mensaje con los datos y abre WhatsApp.

## Secciones

1. Navbar fija + menú hamburguesa
2. Hero con mockup de celular y CTA doble
3. Franja de estadísticas con contadores animados
4. Funciones (6 tarjetas)
5. Sectores: Restaurantes, Cafés y Delivery
6. Cómo funciona en 3 pasos
7. Planes y precios con selector mensual / anual (-20 %)
8. Testimonios
9. Preguntas frecuentes (acordeón)
10. CTA final con formulario de demo
11. Footer y botón flotante de WhatsApp

## Notas del demo

- Las imágenes de `assets/images/` se generaron para este demo; consulta su README para reemplazarlas.
- Los precios, estadísticas y testimonios son de ejemplo. Sustitúyelos por datos reales antes de publicar.
- En el footer, cambia los `href="#"` de redes sociales por los perfiles reales.
