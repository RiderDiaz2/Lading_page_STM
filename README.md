# Instituto Santiago Mariño

<p align="center">
<img width="200" height="200" alt="Santiago_mariño_logo" src="https://github.com/user-attachments/assets/6e3a11ce-445e-4d4b-8506-f7611a5d5cdd" />
</p>

Landing page informativa y adaptable para el Instituto Santiago Mariño. Presenta la propuesta educativa, la oferta académica, las instalaciones, el proceso de admisión y un formulario que envía la solicitud por WhatsApp.

## Características

- Diseño responsive para escritorio, tablet y dispositivos móviles.
- Navegación principal y menú móvil.
- Secciones de misión, visión, oferta académica y instalaciones.
- Tarjetas interactivas de propuesta educativa.
- Ruta visual del proceso de admisión.
- Carrusel de testimonios.
- Formulario de contacto integrado con WhatsApp.
- Tema claro y oscuro según la preferencia del sistema.
- Animaciones que respetan `prefers-reduced-motion`.

## Tecnologías

- HTML5
- CSS3
- JavaScript
- Tailwind CSS mediante CDN
- Google Fonts

El proyecto no requiere dependencias ni un proceso de compilación.

## Ejecutar el sitio

1. Clona el repositorio.

```bash
git clone <URL_DEL_REPOSITORIO>
cd Lading_page_STM
```

2. Inicia un servidor local desde la raíz del proyecto.

```bash
python3 -m http.server 8080
```

3. Abre `http://localhost:8080/src/` en el navegador.

También puedes publicar el contenido de `src/` con GitHub Pages u otro servidor web estático.

## Estructura

```text
.
├── src/
│   ├── index.html          # Página principal
│   ├── assets/img/         # Imágenes e identidad visual
│   ├── css/styles.css      # Estilos personalizados
│   └── js/
│       ├── config.js       # Configuración de WhatsApp
│       ├── main.js         # Contenido e interacciones
│       └── tailwind.config.js
└── README.md
```

## Configuración

El número de WhatsApp y el mensaje inicial se administran en [`src/js/config.js`](src/js/config.js):

```javascript
window.LICEO_CONFIG = {
  whatsapp: '+584124618966',
  whatsappVisible: '+58 412-461-8966',
  mensajeBase: 'Hola, deseo información sobre el proceso de inscripción'
};
```

Usa el número con código de país y únicamente dígitos después de procesarlo. Para mostrar otro número en el pie de página, actualiza también `whatsappVisible`.

## Personalización

- Los textos y datos mostrados dinámicamente se encuentran en `src/js/main.js`.
- Los estilos y variables de color están en `src/css/styles.css`.
- Las clases de Tailwind adicionales se configuran en `src/js/tailwind.config.js`.
- Las imágenes institucionales están en `src/assets/img/`.

## Contribuir

1. Crea una rama desde `main`.
2. Realiza cambios pequeños y específicos.
3. Comprueba el sitio con un servidor local y revisa escritorio y móvil.
4. Abre un pull request con una descripción clara del cambio.
