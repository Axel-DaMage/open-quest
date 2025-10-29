// Animación de máquina de escribir para el título
class Typewriter {
    constructor(element, texts, options = {}) {
        this.element = element;
        this.texts = texts;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.typeSpeed = options.typeSpeed || 50;
        this.deleteSpeed = options.deleteSpeed || 100;
        this.pauseDelay = options.pauseDelay || 2000;
        this.cursorChar = options.cursorChar || '█';
        
        // Comenzar la animación después de un pequeño retraso
        this.createCursor();
        setTimeout(() => {
            this.element.textContent = '';
            this.element.appendChild(this.cursor);
            this.type();
        }, 1000);
    }
    
    createCursor() {
        // Crear el cursor parpadeante
        const cursor = document.createElement('span');
        cursor.className = 'typewriter-cursor';
        cursor.textContent = this.cursorChar;
        this.cursor = cursor;
    }
    
    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            // Borrar caracteres
            this.charIndex--;
            this.updateText(currentText.substring(0, this.charIndex));
            
            if (this.charIndex === 0) {
                this.isDeleting = false;
                this.textIndex = (this.textIndex + 1) % this.texts.length;
                setTimeout(() => this.type(), 500);
                return;
            }
            
            setTimeout(() => this.type(), this.deleteSpeed);
        } else {
            // Escribir caracteres
            this.charIndex++;
            this.updateText(currentText.substring(0, this.charIndex));
            
            if (this.charIndex === currentText.length) {
                this.isDeleting = true;
                setTimeout(() => this.type(), this.pauseDelay);
                return;
            }
            
            setTimeout(() => this.type(), this.typeSpeed);
        }
    }
    
    updateText(text) {
        // Limpiar el contenido del elemento
        this.element.textContent = '';
        // Agregar el texto
        const textNode = document.createTextNode(text);
        this.element.appendChild(textNode);
        // Agregar el cursor al final
        this.element.appendChild(this.cursor);
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Buscar todos los elementos con la clase 'typewriter-effect'
    const elements = document.querySelectorAll('.typewriter-effect');
    
    elements.forEach(element => {
        // Obtener el texto original del elemento
        const originalText = element.textContent.trim();
        
        if (originalText) {
            // Crear la animación con el texto original
            new Typewriter(element, [originalText], {
                typeSpeed: 80,
                deleteSpeed: 40,
                pauseDelay: 3000,
                cursorChar: '█'
            });
        }
    });
});
