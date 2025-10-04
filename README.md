# 🖥️ Generador de Imagen: Programador Linux en Habitación Oscura

## Descripción

Esta aplicación web genera imágenes artísticas de un programador escribiendo código en Linux en una habitación oscura. Utiliza HTML5 Canvas para crear una escena detallada con efectos visuales dinámicos.

## Características

- 🎨 **Generación dinámica de imágenes** usando HTML5 Canvas
- 🌙 **Ambiente nocturno** con iluminación tenue y efectos de brillo
- 💻 **Terminal Linux** con código bash real y sintaxis highlighting
- ⌨️ **Teclado mecánico** con retroiluminación RGB
- ☕ **Elementos realistas** como taza de café con vapor animado
- 🐧 **Logo de Tux** (mascota de Linux)
- 💾 **Descarga de imagen** en formato PNG
- ⚙️ **Opciones configurables** para personalizar la escena

## Cómo usar

### Opción 1: Usando el script de inicio (Recomendado)

```bash
# Dar permisos de ejecución al script
chmod +x start-server.sh

# Iniciar el servidor
./start-server.sh
```

### Opción 2: Iniciando manualmente

```bash
# Navegar al directorio del proyecto
cd proyecto-html

# Iniciar servidor Python
python3 -m http.server 8080
```

### Acceder a la aplicación

Una vez iniciado el servidor, abre tu navegador y visita:

- **Página principal**: http://localhost:8080/src/index.html
- **Generador de imagen**: http://localhost:8080/src/coder-image.html

## Estructura del proyecto

```
/workspace/
├── proyecto-html/
│   ├── src/
│   │   ├── index.html          # Página principal
│   │   └── coder-image.html    # Generador de imagen
│   └── assets/
│       ├── css/
│       │   ├── styles.css      # Estilos página principal
│       │   └── coder-styles.css # Estilos del generador
│       └── js/
│           ├── main.js         # JavaScript principal
│           └── coder-generator.js # Lógica del generador
├── start-server.sh             # Script para iniciar servidor
└── README.md                   # Este archivo
```

## Características de la imagen generada

La imagen incluye los siguientes elementos:

1. **Habitación oscura** con paredes texturizadas
2. **Escritorio de madera** con vetas realistas
3. **Monitor** mostrando una terminal Linux con código bash
4. **Silueta del programador** sentado frente al monitor
5. **Teclado mecánico** con retroiluminación azul
6. **Taza de café** con vapor animado
7. **Logo de Tux** en la esquina
8. **Reloj digital** mostrando hora nocturna (02:47)
9. **Efectos de iluminación** del monitor
10. **LEDs ambientales** y detalles atmosféricos

## Opciones configurables

- ✨ **Efecto de brillo del monitor**: Añade un halo de luz verde alrededor del monitor
- 📝 **Mostrar código en pantalla**: Muestra/oculta el código bash en la terminal
- ⌨️ **Mostrar teclado iluminado**: Muestra/oculta el teclado con retroiluminación

## Tecnologías utilizadas

- HTML5
- CSS3 con animaciones y gradientes
- JavaScript ES6+
- Canvas API para renderizado 2D
- Web Fonts (Fira Code para la terminal)

## Compatibilidad

La aplicación funciona en todos los navegadores modernos que soporten HTML5 Canvas:
- Chrome/Chromium
- Firefox
- Safari
- Edge

## Licencia

Este proyecto es de código abierto y está disponible para uso educativo y personal.

---

🚀 **¡Disfruta generando imágenes de programadores nocturnos en Linux!**