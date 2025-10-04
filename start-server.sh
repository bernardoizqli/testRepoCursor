#!/bin/bash

# Script para iniciar el servidor web local
echo "🚀 Iniciando servidor web local..."
echo "📁 Sirviendo archivos desde: proyecto-html/"
echo ""
echo "🌐 Accede a la aplicación en:"
echo "   → http://localhost:8080/src/index.html (Página principal)"
echo "   → http://localhost:8080/src/coder-image.html (Generador de imagen)"
echo ""
echo "⚡ Presiona Ctrl+C para detener el servidor"
echo ""

cd proyecto-html
python3 -m http.server 8080