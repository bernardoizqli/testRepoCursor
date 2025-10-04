// Generador de imagen de programador en Linux
class CoderImageGenerator {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        
        // Opciones de renderizado
        this.options = {
            showGlowEffect: true,
            showCode: true,
            showKeyboard: true
        };
        
        // Colores temáticos
        this.colors = {
            background: '#0a0a0a',
            wall: '#141414',
            desk: '#2a1810',
            monitor: '#1a1a1a',
            screenGlow: '#00ff41',
            terminalBg: '#000000',
            terminalText: '#00ff41',
            keyboardBase: '#2c2c2c',
            keyboardGlow: '#00aaff',
            personSilhouette: '#1a1a1a',
            coffee: '#4a3020',
            steamColor: 'rgba(255, 255, 255, 0.1)'
        };
        
        this.codeLines = [
            '#!/bin/bash',
            '# Linux System Monitor Script',
            'echo "System Information:"',
            'uname -a',
            'echo "------------------------"',
            'echo "CPU Usage:"',
            'top -bn1 | grep "Cpu(s)"',
            'echo "Memory Usage:"',
            'free -h',
            'echo "Disk Usage:"',
            'df -h',
            '',
            '# Network Status',
            'echo "Network Interfaces:"',
            'ip addr show',
            '',
            '# Running Processes',
            'ps aux | head -10',
            '',
            '# System Uptime',
            'uptime',
            '',
            '# Kernel Modules',
            'lsmod | head -5',
            '',
            'echo "Script completed at $(date)"'
        ];
    }
    
    drawBackground() {
        // Habitación oscura con gradiente
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        gradient.addColorStop(0, '#0a0a0a');
        gradient.addColorStop(1, '#1a1a1a');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Pared con textura sutil
        this.ctx.fillStyle = this.colors.wall;
        this.ctx.fillRect(0, 0, this.width, this.height * 0.7);
        
        // Añadir algo de ruido/textura a la pared
        for (let i = 0; i < 100; i++) {
            const x = Math.random() * this.width;
            const y = Math.random() * (this.height * 0.7);
            const opacity = Math.random() * 0.05;
            this.ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
            this.ctx.fillRect(x, y, 2, 2);
        }
    }
    
    drawDesk() {
        // Mesa de madera oscura
        const deskY = this.height * 0.65;
        const deskHeight = this.height * 0.35;
        
        // Superficie de la mesa con gradiente
        const deskGradient = this.ctx.createLinearGradient(0, deskY, 0, this.height);
        deskGradient.addColorStop(0, '#3a2518');
        deskGradient.addColorStop(0.5, '#2a1810');
        deskGradient.addColorStop(1, '#1a0f08');
        
        this.ctx.fillStyle = deskGradient;
        this.ctx.fillRect(0, deskY, this.width, deskHeight);
        
        // Líneas de madera
        this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.lineWidth = 1;
        for (let i = 0; i < 10; i++) {
            const y = deskY + (i * deskHeight / 10);
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.width, y);
            this.ctx.stroke();
        }
    }
    
    drawMonitor() {
        const monitorX = this.width * 0.3;
        const monitorY = this.height * 0.25;
        const monitorWidth = this.width * 0.4;
        const monitorHeight = this.height * 0.35;
        
        // Efecto de brillo detrás del monitor
        if (this.options.showGlowEffect) {
            const glowGradient = this.ctx.createRadialGradient(
                monitorX + monitorWidth / 2,
                monitorY + monitorHeight / 2,
                0,
                monitorX + monitorWidth / 2,
                monitorY + monitorHeight / 2,
                monitorWidth
            );
            glowGradient.addColorStop(0, 'rgba(0, 255, 65, 0.1)');
            glowGradient.addColorStop(0.5, 'rgba(0, 255, 65, 0.05)');
            glowGradient.addColorStop(1, 'rgba(0, 255, 65, 0)');
            
            this.ctx.fillStyle = glowGradient;
            this.ctx.fillRect(0, 0, this.width, this.height);
        }
        
        // Marco del monitor
        this.ctx.fillStyle = this.colors.monitor;
        this.ctx.fillRect(monitorX - 10, monitorY - 10, monitorWidth + 20, monitorHeight + 20);
        
        // Pantalla
        this.ctx.fillStyle = this.colors.terminalBg;
        this.ctx.fillRect(monitorX, monitorY, monitorWidth, monitorHeight);
        
        // Base del monitor
        this.ctx.fillStyle = '#1a1a1a';
        this.ctx.fillRect(
            monitorX + monitorWidth * 0.35,
            monitorY + monitorHeight + 10,
            monitorWidth * 0.3,
            20
        );
        this.ctx.fillRect(
            monitorX + monitorWidth * 0.25,
            monitorY + monitorHeight + 30,
            monitorWidth * 0.5,
            10
        );
        
        // Contenido de la pantalla - Terminal Linux
        if (this.options.showCode) {
            this.drawTerminalContent(monitorX, monitorY, monitorWidth, monitorHeight);
        }
    }
    
    drawTerminalContent(x, y, width, height) {
        // Prompt y cursor
        this.ctx.font = '14px "Courier New", monospace';
        this.ctx.fillStyle = this.colors.terminalText;
        
        // Título de la terminal
        this.ctx.fillStyle = '#666';
        this.ctx.fillRect(x, y, width, 25);
        this.ctx.fillStyle = '#fff';
        this.ctx.font = '12px sans-serif';
        this.ctx.fillText('user@linux:~/projects$ vim script.sh', x + 10, y + 16);
        
        // Código en la terminal
        this.ctx.font = '13px "Courier New", monospace';
        let lineY = y + 45;
        const lineHeight = 18;
        
        // Dibujar líneas de código con sintaxis highlighting
        for (let i = 0; i < Math.min(this.codeLines.length, 20); i++) {
            const line = this.codeLines[i];
            
            // Colores según el tipo de línea
            if (line.startsWith('#')) {
                // Comentarios en verde más oscuro
                this.ctx.fillStyle = '#00aa41';
            } else if (line.startsWith('echo') || line.includes('ps') || line.includes('df')) {
                // Comandos en cyan
                this.ctx.fillStyle = '#00ffff';
            } else if (line.includes('"')) {
                // Strings en amarillo
                this.ctx.fillStyle = '#ffff00';
            } else {
                // Texto normal
                this.ctx.fillStyle = this.colors.terminalText;
            }
            
            // Número de línea
            this.ctx.fillStyle = '#666';
            this.ctx.fillText(String(i + 1).padStart(2, ' '), x + 10, lineY);
            
            // Código
            if (line.startsWith('#')) {
                this.ctx.fillStyle = '#00aa41';
            } else if (line.includes('echo') || line.includes('uname') || line.includes('top')) {
                this.ctx.fillStyle = '#00ffff';
            } else {
                this.ctx.fillStyle = this.colors.terminalText;
            }
            this.ctx.fillText(line, x + 40, lineY);
            
            lineY += lineHeight;
        }
        
        // Cursor parpadeante
        this.ctx.fillStyle = this.colors.terminalText;
        this.ctx.fillRect(x + 40 + this.codeLines[this.codeLines.length - 1].length * 8, lineY - 15, 8, 2);
    }
    
    drawPerson() {
        // Silueta de la persona
        const centerX = this.width * 0.5;
        const bottomY = this.height * 0.85;
        
        this.ctx.save();
        
        // Cabeza
        this.ctx.beginPath();
        this.ctx.arc(centerX, bottomY - 180, 40, 0, Math.PI * 2);
        this.ctx.fillStyle = this.colors.personSilhouette;
        this.ctx.fill();
        
        // Cuello
        this.ctx.fillRect(centerX - 15, bottomY - 150, 30, 20);
        
        // Torso y brazos
        this.ctx.beginPath();
        // Hombros
        this.ctx.moveTo(centerX - 60, bottomY - 130);
        this.ctx.lineTo(centerX + 60, bottomY - 130);
        // Brazo derecho hacia el teclado
        this.ctx.lineTo(centerX + 80, bottomY - 60);
        this.ctx.lineTo(centerX + 70, bottomY - 50);
        // Parte inferior del torso
        this.ctx.lineTo(centerX + 40, bottomY);
        this.ctx.lineTo(centerX - 40, bottomY);
        // Brazo izquierdo hacia el teclado
        this.ctx.lineTo(centerX - 70, bottomY - 50);
        this.ctx.lineTo(centerX - 80, bottomY - 60);
        this.ctx.closePath();
        this.ctx.fill();
        
        // Manos sobre el teclado
        this.ctx.beginPath();
        this.ctx.arc(centerX - 70, bottomY - 45, 12, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.arc(centerX + 70, bottomY - 45, 12, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.restore();
    }
    
    drawKeyboard() {
        if (!this.options.showKeyboard) return;
        
        const keyboardX = this.width * 0.35;
        const keyboardY = this.height * 0.75;
        const keyboardWidth = this.width * 0.3;
        const keyboardHeight = 80;
        
        // Base del teclado
        this.ctx.fillStyle = this.colors.keyboardBase;
        this.ctx.fillRect(keyboardX, keyboardY, keyboardWidth, keyboardHeight);
        
        // Efecto de retroiluminación
        const glowGradient = this.ctx.createLinearGradient(
            keyboardX,
            keyboardY,
            keyboardX,
            keyboardY + keyboardHeight
        );
        glowGradient.addColorStop(0, 'rgba(0, 170, 255, 0.2)');
        glowGradient.addColorStop(1, 'rgba(0, 170, 255, 0)');
        this.ctx.fillStyle = glowGradient;
        this.ctx.fillRect(keyboardX, keyboardY, keyboardWidth, keyboardHeight);
        
        // Teclas
        const keySize = 18;
        const keyGap = 4;
        const rows = 4;
        const cols = 12;
        
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const x = keyboardX + 10 + col * (keySize + keyGap);
                const y = keyboardY + 10 + row * (keySize + keyGap);
                
                // Tecla base
                this.ctx.fillStyle = '#3a3a3a';
                this.ctx.fillRect(x, y, keySize, keySize);
                
                // Brillo de tecla aleatoria (simulando uso)
                if (Math.random() > 0.8) {
                    this.ctx.fillStyle = 'rgba(0, 170, 255, 0.5)';
                    this.ctx.fillRect(x, y, keySize, keySize);
                }
                
                // Borde de tecla
                this.ctx.strokeStyle = '#222';
                this.ctx.strokeRect(x, y, keySize, keySize);
            }
        }
    }
    
    drawCoffee() {
        // Taza de café
        const cupX = this.width * 0.75;
        const cupY = this.height * 0.7;
        const cupWidth = 40;
        const cupHeight = 50;
        
        // Sombra de la taza
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        this.ctx.beginPath();
        this.ctx.ellipse(cupX + cupWidth/2, cupY + cupHeight + 5, cupWidth/2 + 5, 8, 0, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Cuerpo de la taza
        this.ctx.fillStyle = '#3a3a3a';
        this.ctx.fillRect(cupX, cupY, cupWidth, cupHeight);
        
        // Café dentro
        this.ctx.fillStyle = this.colors.coffee;
        this.ctx.fillRect(cupX + 3, cupY + 10, cupWidth - 6, cupHeight - 13);
        
        // Asa de la taza
        this.ctx.strokeStyle = '#3a3a3a';
        this.ctx.lineWidth = 4;
        this.ctx.beginPath();
        this.ctx.arc(cupX + cupWidth, cupY + cupHeight/2, 12, -Math.PI/2, Math.PI/2);
        this.ctx.stroke();
        
        // Vapor del café
        this.drawSteam(cupX + cupWidth/2, cupY);
    }
    
    drawSteam(x, y) {
        // Animación de vapor
        for (let i = 0; i < 3; i++) {
            const offsetX = Math.sin(Date.now() / 1000 + i) * 5;
            const steamY = y - 10 - i * 15;
            
            this.ctx.beginPath();
            this.ctx.moveTo(x + offsetX, steamY);
            this.ctx.quadraticCurveTo(
                x + offsetX + 10, steamY - 10,
                x + offsetX - 5, steamY - 20
            );
            this.ctx.strokeStyle = this.colors.steamColor;
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
        }
    }
    
    drawLinuxLogo() {
        // Pequeño logo de Tux en la esquina
        const logoX = this.width * 0.05;
        const logoY = this.height * 0.05;
        const size = 60;
        
        // Sticker de Tux simplificado
        this.ctx.fillStyle = '#fff';
        // Cuerpo
        this.ctx.beginPath();
        this.ctx.ellipse(logoX + size/2, logoY + size * 0.6, size * 0.35, size * 0.4, 0, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Cabeza
        this.ctx.beginPath();
        this.ctx.arc(logoX + size/2, logoY + size * 0.3, size * 0.25, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Pico
        this.ctx.fillStyle = '#ffa500';
        this.ctx.beginPath();
        this.ctx.moveTo(logoX + size/2, logoY + size * 0.35);
        this.ctx.lineTo(logoX + size/2 - 8, logoY + size * 0.4);
        this.ctx.lineTo(logoX + size/2 + 8, logoY + size * 0.4);
        this.ctx.closePath();
        this.ctx.fill();
        
        // Ojos
        this.ctx.fillStyle = '#000';
        this.ctx.beginPath();
        this.ctx.arc(logoX + size/2 - 8, logoY + size * 0.28, 3, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.beginPath();
        this.ctx.arc(logoX + size/2 + 8, logoY + size * 0.28, 3, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Texto "Linux"
        this.ctx.fillStyle = '#00ff41';
        this.ctx.font = 'bold 12px sans-serif';
        this.ctx.fillText('LINUX', logoX + size/2 - 18, logoY + size + 15);
    }
    
    drawAmbientDetails() {
        // Algunos LEDs o luces ambientales
        for (let i = 0; i < 5; i++) {
            const x = Math.random() * this.width;
            const y = this.height * 0.6 + Math.random() * 50;
            const color = Math.random() > 0.5 ? 'rgba(0, 255, 0, 0.3)' : 'rgba(0, 170, 255, 0.3)';
            
            this.ctx.beginPath();
            this.ctx.arc(x, y, 2, 0, Math.PI * 2);
            this.ctx.fillStyle = color;
            this.ctx.fill();
            
            // Pequeño brillo
            const glowGradient = this.ctx.createRadialGradient(x, y, 0, x, y, 10);
            glowGradient.addColorStop(0, color);
            glowGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
            this.ctx.fillStyle = glowGradient;
            this.ctx.fillRect(x - 10, y - 10, 20, 20);
        }
        
        // Reloj digital en la pared
        this.drawClock();
    }
    
    drawClock() {
        const clockX = this.width * 0.85;
        const clockY = this.height * 0.1;
        
        // Marco del reloj
        this.ctx.fillStyle = '#1a1a1a';
        this.ctx.fillRect(clockX, clockY, 80, 30);
        
        // Pantalla del reloj
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(clockX + 5, clockY + 5, 70, 20);
        
        // Hora
        const now = new Date();
        const time = '02:47'; // Hora nocturna típica de programación
        
        this.ctx.fillStyle = '#00ff00';
        this.ctx.font = '16px "Courier New", monospace';
        this.ctx.fillText(time, clockX + 15, clockY + 20);
    }
    
    updateOptions() {
        this.options.showGlowEffect = document.getElementById('showGlowEffect').checked;
        this.options.showCode = document.getElementById('showCode').checked;
        this.options.showKeyboard = document.getElementById('showKeyboard').checked;
    }
    
    generate() {
        // Limpiar canvas
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // Actualizar opciones
        this.updateOptions();
        
        // Dibujar escena completa
        this.drawBackground();
        this.drawDesk();
        this.drawMonitor();
        this.drawKeyboard();
        this.drawPerson();
        this.drawCoffee();
        this.drawLinuxLogo();
        this.drawAmbientDetails();
        
        // Aplicar filtro de ruido para más realismo
        this.applyNoiseFilter();
    }
    
    applyNoiseFilter() {
        const imageData = this.ctx.getImageData(0, 0, this.width, this.height);
        const data = imageData.data;
        
        for (let i = 0; i < data.length; i += 4) {
            const noise = (Math.random() - 0.5) * 10;
            data[i] += noise;     // R
            data[i + 1] += noise; // G
            data[i + 2] += noise; // B
        }
        
        this.ctx.putImageData(imageData, 0, 0);
    }
    
    download() {
        const link = document.createElement('a');
        link.download = 'linux-coder-dark-room.png';
        link.href = this.canvas.toDataURL();
        link.click();
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const generator = new CoderImageGenerator('coderCanvas');
    
    // Generar imagen inicial
    generator.generate();
    
    // Eventos de botones
    document.getElementById('regenerateBtn').addEventListener('click', () => {
        generator.generate();
    });
    
    document.getElementById('downloadBtn').addEventListener('click', () => {
        generator.download();
    });
    
    // Eventos de opciones
    document.getElementById('showGlowEffect').addEventListener('change', () => {
        generator.generate();
    });
    
    document.getElementById('showCode').addEventListener('change', () => {
        generator.generate();
    });
    
    document.getElementById('showKeyboard').addEventListener('change', () => {
        generator.generate();
    });
});