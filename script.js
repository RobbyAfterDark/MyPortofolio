document.addEventListener('DOMContentLoaded', () => {
    const themeSwitch = document.getElementById('theme-switch');
    const body = document.body;
    const darkModeClass = 'dark-mode';

    // --- 1. DARK MODE INITIALIZATION & PERSISTENCE ---
    const isDarkModePreferred = localStorage.getItem('dark-mode') === 'true' || 
                               (localStorage.getItem('dark-mode') === null && 
                                window.matchMedia && 
                                window.matchMedia('(prefers-color-scheme: dark)').matches);

    // Terapkan mode awal
    if (isDarkModePreferred) {
        body.classList.add(darkModeClass);
        themeSwitch.checked = true;
    } else {
        body.classList.remove(darkModeClass);
        themeSwitch.checked = false;
    }

    // Event listener untuk tombol geser
    themeSwitch.addEventListener('change', () => {
        if (themeSwitch.checked) {
            body.classList.add(darkModeClass);
            localStorage.setItem('dark-mode', 'true');
        } else {
            body.classList.remove(darkModeClass);
            localStorage.setItem('dark-mode', 'false');
        }
    });

    // --- 2. HAMBURGER MENU TOGGLE ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            navLinks.classList.toggle('active');
        });
        
        // Tutup menu saat link di klik (untuk mobile)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // --- 3. SCROLL PROGRESS BAR ---
    const progressBar = document.getElementById('progressBar');
    
    function updateProgressBar() {
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = document.documentElement.scrollTop;
        const percentage = (scrolled / totalHeight) * 100;
        
        progressBar.style.width = percentage + '%';
    }

    window.addEventListener('scroll', updateProgressBar);
    window.addEventListener('resize', updateProgressBar); 
    updateProgressBar();


    // --- 4. INTERSECTION OBSERVER FOR ANIMATIONS ---
    const animatedElements = document.querySelectorAll('.section-title, .skill-card, .proyek-card, #sertifikasi');
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.1
    });

    animatedElements.forEach(element => {
        if (!element.closest('#hero')) {
             observer.observe(element);
        }
    });
});