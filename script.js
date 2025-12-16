document.addEventListener('DOMContentLoaded', () => {

    // --- LÓGICA DO MENU HAMBURGER (MOBILE) ---
    const menuHamburger = document.querySelector('.menu-hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (menuHamburger) {
        menuHamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- ANIMAÇÃO DOS ELEMENTOS AO ROLAR A PÁGINA (SCROLL) ---
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => scrollObserver.observe(el));

    // --- LÓGICA DO CONTADOR DE ESTATÍSTICAS ---
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsSection = document.querySelector('.stats-section');
    let hasCounted = false;

    const countUp = () => {
        if (hasCounted) return;
        hasCounted = true;

        statNumbers.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const speed = 200; // Maior = mais lento

            const updateCount = () => {
                const increment = target / speed;
                if (count < target) {
                    count += increment;
                    counter.innerText = Math.ceil(count).toLocaleString('pt-BR');
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target.toLocaleString('pt-BR');
                }
            };
            updateCount();
        });
    };

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    countUp();
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(statsSection);
    }
    
    // --- LÓGICA DO CARROSSEL DE DEPOIMENTOS ---
    const slider = document.querySelector('.testimonial-slider');
    if (slider) {
        const slides = document.querySelectorAll('.testimonial-slide');
        const prevBtn = document.querySelector('.slider-btn.prev');
        const nextBtn = document.querySelector('.slider-btn.next');
        let currentIndex = 0;
        
        function goToSlide(index) {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;
            slider.style.transform = `translateX(-${index * 100}%)`;
            currentIndex = index;
        }

        prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
        nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
        
        // Auto-play
        setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 7000); // Muda a cada 7 segundos
    }

    // --- LÓGICA DO FORMULÁRIO (EXISTENTE) ---
    const form = document.getElementById('recruitment-form');
    if (form) {
        const formMessage = document.getElementById('form-message');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const nickname = document.getElementById('nickname').value;
            formMessage.style.color = 'var(--purple)';
            formMessage.textContent = `Obrigado, ${nickname}! Sua aplicação foi enviada com sucesso.`;
            form.reset();
            setTimeout(() => { formMessage.textContent = ''; }, 6000);
        });
    }
});