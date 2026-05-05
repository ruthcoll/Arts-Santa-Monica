document.addEventListener('DOMContentLoaded', () => {

    /* ============================================================
       1. CARRUSSEL D'ACTIVITATS
       ============================================================ */
    const container = document.getElementById('activities-container');
    const pages = document.querySelectorAll('.page-num');
    const viewport = document.querySelector('.carousel-viewport');
    let currentIndex = 0;

    function updateCarousel(index) {
        if (!container || !viewport) return;

        const isTablet = window.innerWidth <= 1100 && window.innerWidth >= 768;
        const isMobile = window.innerWidth < 768;
        const items = document.querySelectorAll('.activity-item');
        
        if (items.length === 0) return;

        // Lògica de límits
        let maxIndex = 0;
        if (isMobile) maxIndex = items.length - 1; // 4 pàgines
        if (isTablet) maxIndex = 1; // 2 pàgines (2+2)
        
        if (index > maxIndex) index = maxIndex;
        if (index < 0) index = 0;
        currentIndex = index;

        // CÀLCUL DE MOVIMENT REAL
        const viewportWidth = viewport.offsetWidth;
        const moveAmount = currentIndex * viewportWidth;
        container.style.transform = `translateX(-${moveAmount}px)`;

        // Estils de paginació
        pages.forEach((p, i) => {
            p.classList.toggle('active', i === currentIndex);
            if (isTablet && i > 1) {
                p.style.display = 'none';
            } else if (window.innerWidth > 1100) {
                p.style.display = 'none';
            } else {
                p.style.display = 'inline-block';
            }
        });
    }

    // Esdeveniments Carrussel
    pages.forEach((page, i) => {
        page.addEventListener('click', () => updateCarousel(i));
    });

    window.addEventListener('resize', () => updateCarousel(currentIndex));

    // Inicialització
    updateCarousel(0);


    /* ============================================================
       2. FORMULARI DE CONTACTE I MODAL
       ============================================================ */
    const form = document.getElementById('contactForm');
    const modal = document.getElementById('feedbackModal');
    const closeModal = document.getElementById('closeModal');
    const body = document.body;

    if (form && modal) {
        const tancarModal = () => {
            modal.style.display = 'none';
            body.classList.remove('modal-open');
        };

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            // 1. Validar Nom
            const name = document.getElementById('name');
            if (name && name.value.trim().length < 2) {
                showError('name', true);
                isValid = false;
            } else {
                showError('name', false);
            }

            // 2. Validar Email
            const email = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email && !emailRegex.test(email.value)) {
                showError('email', true);
                isValid = false;
            } else {
                showError('email', false);
            }

            // 3. Validar Missatge
            const message = document.getElementById('message');
            if (message && message.value.trim().length < 10) {
                showError('message', true);
                isValid = false;
            } else {
                showError('message', false);
            }

            if (isValid) {
                modal.style.display = 'block';
                body.classList.add('modal-open');
                form.reset();
            }
        });

        if (closeModal) {
            closeModal.onclick = tancarModal;
        }

        window.onclick = (event) => {
            if (event.target == modal) {
                tancarModal();
            }
        };
    }

    // Funció per mostrar errors
    function showError(fieldId, isVisible) {
        const inputElement = document.getElementById(fieldId);
        if (!inputElement) return;
        
        const group = inputElement.parentElement;
        const errorSpan = document.getElementById(fieldId + 'Error');
        
        if (isVisible) {
            group.classList.add('invalid');
            if (errorSpan) errorSpan.style.display = 'block';
        } else {
            group.classList.remove('invalid');
            if (errorSpan) errorSpan.style.display = 'none';
        }
    }

}); // Tancament correcte de tot el bloc