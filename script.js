document.addEventListener('DOMContentLoaded', () => {
    
    // Configuração do Scroll Reveal
    const observerOptions = {
        threshold: 0.1, 
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-up-active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up-init');
    
    fadeElements.forEach((el, index) => {
        const delay = (index % 5) * 0.1; 
        el.style.transitionDelay = `${delay}s`;
        observer.observe(el);
    });

    // Navbar Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 5, 0.9)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
            navbar.style.padding = '1rem 5%';
        } else {
            navbar.style.background = 'rgba(5, 5, 5, 0.7)';
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '1.2rem 5%';
        }
    });

    const mobileBtn = document.querySelector('.mobile-menu-icon');
    if(mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            console.log("Menu mobile acionado");
        });
    }
});