// Variables para controlar el botón "No"
let noButtonMoveCount = 0;
const noButton = document.getElementById('btn-no');
const container = document.querySelector('.buttons-container');

// Función para cuando se presiona "Sí"
function sayYes() {
    const questionContainer = document.getElementById('question-container');
    const successContainer = document.getElementById('success-container');
    
    // Ocultar la pregunta
    questionContainer.style.display = 'none';
    
    // Mostrar el mensaje de éxito
    successContainer.style.display = 'block';
    
    // Crear lluvia de corazones
    createHeartRain();
    
    // Cambiar el fondo a colores más románticos
    document.body.style.background = 'linear-gradient(45deg, #ff6b9d, #ff8fab, #ffa8cc, #ff6b9d)';
}

// Función para mover el botón "No"
function moveNoButton() {
    noButtonMoveCount++;
    
    // Obtener dimensiones de la ventana completa
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const buttonRect = noButton.getBoundingClientRect();
    
    let newX, newY;
    
    // Hacer que el botón se mueva MUCHO más lejos cada vez
    const moveDistance = Math.min(100 + (noButtonMoveCount * 30), 400);
    
    // Generar posición aleatoria más extrema
    const angle = Math.random() * 2 * Math.PI;
    newX = Math.cos(angle) * moveDistance;
    newY = Math.sin(angle) * moveDistance;
    
    // Asegurar que no se salga completamente de la pantalla
    const maxX = windowWidth - buttonRect.width - 50;
    const maxY = windowHeight - buttonRect.height - 50;
    
    // Si se sale mucho, ponerlo en el lado opuesto
    if (Math.abs(newX) > maxX / 2) {
        newX = newX > 0 ? maxX / 2 : -maxX / 2;
    }
    if (Math.abs(newY) > maxY / 2) {
        newY = newY > 0 ? maxY / 2 : -maxY / 2;
    }
    
    // Aplicar la transformación
    noButton.style.transform = `translate(${newX}px, ${newY}px)`;
    noButton.classList.add('moving');
    
    // Cambiar el texto del botón después de varios intentos
    if (noButtonMoveCount === 2) {
        noButton.textContent = '¿En serio?';
    } else if (noButtonMoveCount === 4) {
        noButton.textContent = '¡No me vas a atrapar!';
    } else if (noButtonMoveCount === 6) {
        noButton.textContent = '¡Imposible!';
    } else if (noButtonMoveCount === 8) {
        noButton.textContent = '¡Dale que sí!';
    } else if (noButtonMoveCount === 10) {
        noButton.textContent = '¡Por favor!';
    } else if (noButtonMoveCount === 12) {
        noButton.textContent = '¡Rendite!';
    } else if (noButtonMoveCount === 15) {
        noButton.textContent = '¡BASTA!';
    }
    
    // Hacer que el botón "Sí" crezca hasta 10 veces su tamaño
    const yesButton = document.getElementById('btn-yes');
    const currentScale = 1 + (noButtonMoveCount * 0.3); // Crece mucho más rápido
    yesButton.style.transform = `scale(${Math.min(currentScale, 10)})`;
    
    // Hacer el botón "Sí" más llamativo
    if (noButtonMoveCount > 3) {
        yesButton.style.boxShadow = `0 0 ${noButtonMoveCount * 8}px rgba(255, 107, 157, 0.8)`;
        yesButton.style.animation = 'pulse 0.5s infinite alternate';
    }
    
    // Cuando el botón sea muy grande, ajustar su posición para que no se salga
    if (currentScale > 5) {
        yesButton.style.position = 'fixed';
        yesButton.style.left = '50%';
        yesButton.style.top = '50%';
        yesButton.style.transform = `translate(-50%, -50%) scale(${Math.min(currentScale, 10)})`;
        yesButton.style.zIndex = '1000';
    }
    
    // Después de muchos intentos, hacer el botón "No" muy pequeño y casi invisible
    if (noButtonMoveCount > 8) {
        const shrinkScale = Math.max(0.1, 1 - (noButtonMoveCount - 8) * 0.15);
        const opacity = Math.max(0.2, 1 - (noButtonMoveCount - 8) * 0.1);
        noButton.style.transform += ` scale(${shrinkScale})`;
        noButton.style.opacity = opacity;
    }
    
    // Después de 15 intentos, hacer que el botón "No" desaparezca casi completamente
    if (noButtonMoveCount > 15) {
        noButton.style.opacity = '0.1';
        noButton.style.transform += ` scale(0.05)`;
        noButton.textContent = '...';
    }
}

// Crear lluvia de corazones
function createHeartRain() {
    const hearts = ['💕', '💖', '💗', '💝', '💘', '❤️', '💓', '💞'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart-particle';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            
            // Posición aleatoria en la parte superior
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = '-50px';
            
            // Tamaño aleatorio
            heart.style.fontSize = (Math.random() * 2 + 1) + 'rem';
            
            document.body.appendChild(heart);
            
            // Eliminar después de la animación
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 100);
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Detectar cuando el cursor se acerca al botón "No"
    noButton.addEventListener('mouseenter', moveNoButton);
    
    // También mover cuando el cursor esté cerca (no solo encima)
    document.addEventListener('mousemove', (e) => {
        const buttonRect = noButton.getBoundingClientRect();
        const buttonCenterX = buttonRect.left + buttonRect.width / 2;
        const buttonCenterY = buttonRect.top + buttonRect.height / 2;
        
        const distance = Math.sqrt(
            Math.pow(e.clientX - buttonCenterX, 2) + 
            Math.pow(e.clientY - buttonCenterY, 2)
        );
        
        // Si el cursor está a menos de 150px del botón, moverlo (más sensible)
        if (distance < 150 && !noButton.classList.contains('moving')) {
            moveNoButton();
        }
    });
    
    // Quitar la clase 'moving' después de la transición
    noButton.addEventListener('transitionend', () => {
        noButton.classList.remove('moving');
    });
    
    // Prevenir que se pueda hacer clic en el botón "No"
    noButton.addEventListener('click', (e) => {
        e.preventDefault();
        moveNoButton();
        return false;
    });
    
    // Agregar algunos corazones flotantes de fondo
    setInterval(() => {
        if (document.getElementById('question-container').style.display !== 'none') {
            const heart = document.createElement('div');
            heart.textContent = '💕';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = '100vh';
            heart.style.fontSize = '1.5rem';
            heart.style.color = 'rgba(255, 107, 157, 0.3)';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '-1';
            heart.style.animation = 'floatUp 8s ease-out forwards';
            
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 8000);
        }
    }, 2000);
});