// Funcionalidad de header auto-ocultable
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    
    if (!header) return;
    
    // Crear el botón de flecha para revelar el header
    const toggleButton = document.createElement('div');
    toggleButton.className = 'header-toggle';
    toggleButton.innerHTML = '▼';
    document.body.appendChild(toggleButton);
    
    let isHeaderVisible = true;
    let hideTimeout;
    
    // Función para ocultar el header
    const hideHeader = () => {
        header.classList.add('header-hidden');
        toggleButton.classList.add('visible');
        isHeaderVisible = false;
    };
    
    // Función para mostrar el header
    const showHeader = () => {
        header.classList.remove('header-hidden');
        toggleButton.classList.remove('visible');
        isHeaderVisible = true;
    };
    
    // Programar el ocultamiento automático después de 3 segundos
    const scheduleHide = () => {
        clearTimeout(hideTimeout);
        hideTimeout = setTimeout(() => {
            hideHeader();
        }, 1500);
    };
    
    // Mostrar header al pasar el mouse por encima
    header.addEventListener('mouseenter', () => {
        showHeader();
        clearTimeout(hideTimeout);
    });
    
    // Ocultar header cuando el mouse sale
    header.addEventListener('mouseleave', () => {
        scheduleHide();
    });
    
    // Mostrar header al hacer clic en el botón de flecha
    toggleButton.addEventListener('click', () => {
        showHeader();
        scheduleHide();
    });
    
    // Mostrar header al pasar el mouse por el botón
    toggleButton.addEventListener('mouseenter', () => {
        showHeader();
        clearTimeout(hideTimeout);
    });
    
    // Iniciar el temporizador de ocultamiento automático
    scheduleHide();
});
