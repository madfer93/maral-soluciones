# MARAL Soluciones Móviles - UI Demo 📱⚡

Demo funcional de la interfaz de usuario (Frontend) para MARAL Soluciones Móviles, laboratorio técnico avanzado.

Este proyecto es una maqueta (Single Page Application - SPA) construida sin frameworks complejos pesados, enfocada en un rendimiento ultrarrápido y una estética de diseño premium (glassmorphism, tema oscuro, acentos en neón).

## 🚀 Características Principales

*   **Arquitectura SPA Vanilla:** Navegación por estados sin recarga de página (100% JavaScript Vanilla), emulando la fluidez de un framework reactivo.
*   **Diseño Premium UI/UX:** Interfaz limpia en Dark Mode, sombras profundas, y efectos translúcidos usando **Tailwind CSS**.
*   **Asistente Virtual IA "Leda":** Interfaz de chat simulada integrada directamente en la pantalla con mini-formulario de agendamiento.
*   **Carrito Interactivo:** Modal lateral de compra funcional (añadir, sumar totales y remover items locales).
*   **Dashboard Administrativo (Demo):** Panel `/admin.html` separado con interfaces simuladas para la gestión de productos y difusiones omnicanal a redes sociales (Blog, Meta, Instagram).
*   **Mobile-First:** 100% responsiva y optimizada para la conversión en teléfonos móviles.

## 🛠️ Stack Tecnológico

*   **HTML5 Semántico**
*   **Tailwind CSS** (vía CDN para desarrollo rápido libre de dependencias)
*   **JavaScript Vanilla** (ES6+)
*   **Lucide Icons** (Iconografía minimalista SVG)

## 📁 Estructura del Proyecto

*   `index.html`: La aplicación cliente principal (Tienda, Servicios, Contacto).
*   `admin.html`: El entorno simulado para administradores del negocio.
*   `legales.html`: Documentación legal adaptada al Estatuto del Consumidor en Colombia.
*   `css/style.css`: Estilos customizados para barra de desplazamiento y glassmorphism avanzado que Tailwind no cubre nativamente.
*   `js/app.js`: Cerebro del frontend cliente (rutas, botones, Leda IA, carrito).
*   `js/admin.js`: Lógica del panel de administración (interacciones simuladas).

> **Nota para el Cliente/Equipo Técnico:** Esta versión representa la capa de interfaz gráfica y la experiencia de usuario (Mockup Evolucionado). La integración con bases de datos (postgreSQL/Supabase) y el paso a un framework como Next.js/React se consideraría la fase 2 para transformar el proyecto en una plataforma SaaS completa de gestión de clientes e inventario.
