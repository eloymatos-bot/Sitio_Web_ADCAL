// Inicio: Script de carrusel (Enlazado en templates/index.html)

const datosCarrusel = [
    { frase: "LECHE", bgClass: "carrusel-bg-0" },
    { frase: "QUESO", bgClass: "carrusel-bg-1" },
    { frase: "YOGUR", bgClass: "carrusel-bg-2" }
];

let indiceActual = 0;
let intervaloCarrusel;

function actualizarCarrusel() {
    const fraseEl = document.getElementById('carrusel-frase');
    const imagenEl = document.getElementById('carrusel-imagen');

    if (fraseEl && imagenEl) {
        // Solo lógica: aplicamos la clase de CSS para ocultar
        fraseEl.classList.add('carrusel-oculto');
        imagenEl.classList.add('carrusel-oculto');

        setTimeout(() => {
            // Obtener el idioma seleccionado o 'es' por defecto
            const currentLang = localStorage.getItem('selectedLang') || 'es';
            const transKey = `carrusel_frase_${indiceActual}`;
            
            // Usar traducción si existe, sino el valor por defecto
            if (window.translations && window.translations[currentLang] && window.translations[currentLang][transKey]) {
                fraseEl.textContent = window.translations[currentLang][transKey];
            } else {
                fraseEl.textContent = datosCarrusel[indiceActual].frase;
            }

            // Eliminamos las clases de fondo antiguas
            datosCarrusel.forEach(dato => imagenEl.classList.remove(dato.bgClass));
            // Agregamos la clase de fondo nueva
            imagenEl.classList.add(datosCarrusel[indiceActual].bgClass);

            // Quitamos la clase de CSS para mostrar de nuevo
            fraseEl.classList.remove('carrusel-oculto');
            imagenEl.classList.remove('carrusel-oculto');
        }, 300); // 300ms coordinado con el CSS
    }
}

function moverCarrusel(direccion) {
    if (direccion === 'izquierda') {
        indiceActual = (indiceActual - 1 + datosCarrusel.length) % datosCarrusel.length;
    } else if (direccion === 'derecha') {
        indiceActual = (indiceActual + 1) % datosCarrusel.length;
    }
    actualizarCarrusel();
    reiniciarIntervalo();
}

function iniciarCarrusel() {
    intervaloCarrusel = setInterval(() => {
        indiceActual = (indiceActual + 1) % datosCarrusel.length;
        actualizarCarrusel();
    }, 3500);
}

function reiniciarIntervalo() {
    clearInterval(intervaloCarrusel);
    iniciarCarrusel();
}

// Escuchar cambios de idioma para actualizar el texto actual inmediatamente
window.addEventListener('languageChanged', () => {
    const fraseEl = document.getElementById('carrusel-frase');
    if (fraseEl) {
        const currentLang = localStorage.getItem('selectedLang') || 'es';
        const transKey = `carrusel_frase_${indiceActual}`;
        if (window.translations && window.translations[currentLang] && window.translations[currentLang][transKey]) {
            fraseEl.textContent = window.translations[currentLang][transKey];
        }
    }
});


// Iniciar cuando el documento haya cargado
document.addEventListener("DOMContentLoaded", () => {
    // Al iniciar, le ponemos el color por defecto para que las clases CSS tomen control
    const imagenEl = document.getElementById('carrusel-imagen');
    if (imagenEl) {
        imagenEl.classList.add(datosCarrusel[0].bgClass);
    }
    actualizarCarrusel();
    iniciarCarrusel();
});

function verProductos() {
    alert("Redirigiendo a la galería completa de productos...");
}

// Fin: Script de carrusel

// ===== CARRUSEL SOCIOS =====
function moverCarruselSocios(direccion) {
    if (direccion === 'anterior') {
        console.log("Desplazando hacia la izquierda.");
    } else if (direccion === 'siguiente') {
        console.log("Desplazando hacia la derecha.");
    }
}
// Fin: CARRUSEL SOCIOS

// ===== CARRUSEL PRODUCTOS ÍNDICE =====
function moverCarrusel(direccion) {
    if(direccion === 'izquierda') {
        console.log("Moviendo carrusel hacia la izquierda");
    } else if (direccion === 'derecha') {
        console.log("Moviendo carrusel hacia la derecha");
    }
}

// ===== CARRUSEL SOCIOS =====
function moverCarruselSocios(direccion) {
    if (direccion === 'anterior') {
        console.log("Desplazando hacia la izquierda.");
    } else if (direccion === 'siguiente') {
        console.log("Desplazando hacia la derecha.");
    }
}

// ===== CARRUSEL CATÁLOGO PRODUCTOS =====
const products = [
    { id: 1, name: 'Queso Fresco' },
    { id: 2, name: 'Leche Entera' },
    { id: 3, name: 'Yogurt Natural' },
    { id: 4, name: 'Mantequilla' },
    { id: 5, name: 'Crema de Leche' },
];

let currentIndex = 2;

const track = document.getElementById('carousel-track');
const productNameEl = document.getElementById('product-name');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

function createCards() {
    track.innerHTML = '';
    products.forEach((product, index) => {
        const card = document.createElement('div');
        card.id = `card-${index}`;
        card.className = 'absolute transition-all duration-500 ease-out flex items-center justify-center';

        card.innerHTML = `
            <div class="card-inner w-[280px] md:w-[320px] h-[350px] md:h-[400px] border-2 border-gray-600 rounded-[48px] relative overflow-hidden transition-all shadow-lg">
                <div class="absolute inset-0 opacity-40">
                    <div class="absolute inset-0 border-r border-gray-500 origin-center rotate-45 transform scale-[1.5]"></div>
                    <div class="absolute inset-0 border-r border-gray-500 origin-center -rotate-45 transform scale-[1.5]"></div>
                </div>
                <div class="absolute inset-0 flex items-center justify-center">
                    <div class="w-16 h-16 border-2 border-gray-400 rounded-full flex items-center justify-center">
                        <div class="w-8 h-8 bg-gray-400 opacity-20 rounded-full"></div>
                    </div>
                </div>
            </div>
        `;
        track.appendChild(card);
    });
    updateCarousel();
}

function updateCarousel() {
    products.forEach((_, index) => {
        const card = document.getElementById(`card-${index}`);
        const inner = card.querySelector('.card-inner');
        const diff = (index - currentIndex + products.length) % products.length;

        let state = 'hidden';
        if (diff === 0) state = 'center';
        else if (diff === 1 || diff === -4) state = 'right-1';
        else if (diff === 2 || diff === -3) state = 'right-2';
        else if (diff === 3 || diff === -2) state = 'left-2';
        else if (diff === 4 || diff === -1) state = 'left-1';

        card.style.opacity = '1';
        card.style.filter = 'blur(0px)';

        switch (state) {
            case 'center':
                card.style.transform = 'translateX(0) scale(1)';
                card.style.zIndex = '30';
                inner.style.backgroundColor = '#f3f4f6';
                break;
            case 'left-1':
                card.style.transform = 'translateX(-260px) scale(0.85)';
                card.style.zIndex = '20';
                card.style.opacity = '0.7';
                card.style.filter = 'blur(1px)';
                inner.style.backgroundColor = '#9ca3af';
                break;
            case 'left-2':
                card.style.transform = 'translateX(-420px) scale(0.7)';
                card.style.zIndex = '10';
                card.style.opacity = '0.4';
                card.style.filter = 'blur(2px)';
                inner.style.backgroundColor = '#9ca3af';
                break;
            case 'right-1':
                card.style.transform = 'translateX(260px) scale(0.85)';
                card.style.zIndex = '20';
                card.style.opacity = '0.7';
                card.style.filter = 'blur(1px)';
                inner.style.backgroundColor = '#9ca3af';
                break;
            case 'right-2':
                card.style.transform = 'translateX(420px) scale(0.7)';
                card.style.zIndex = '10';
                card.style.opacity = '0.4';
                card.style.filter = 'blur(2px)';
                inner.style.backgroundColor = '#9ca3af';
                break;
            default:
                card.style.opacity = '0';
                card.style.zIndex = '0';
        }
    });

    productNameEl.textContent = products[currentIndex].name;
}

if (prevBtn && nextBtn && track) {
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + products.length) % products.length;
        updateCarousel();
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % products.length;
        updateCarousel();
    });

    const catLacteos = document.getElementById('cat-lacteos');
    const catAgricolas = document.getElementById('cat-agricolas');

    function toggleCat(active, inactive) {
        active.className = 'px-8 py-2.5 rounded-full text-sm font-medium transition-all duration-300 bg-white text-gray-900 shadow-sm';
        inactive.className = 'px-8 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-gray-300 hover:text-white hover:bg-gray-700/50';
    }

    catLacteos.addEventListener('click', () => toggleCat(catLacteos, catAgricolas));
    catAgricolas.addEventListener('click', () => toggleCat(catAgricolas, catLacteos));

    createCards();
}
// Fin: CARRUSEL CATÁLOGO PRODUCTOS
