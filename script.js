/* ===================================
   Y-VISION Profile Site — script.js
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ——————————————————————————————
    // 1. Hero Text Load Animation
    // ——————————————————————————————
    const heroTitle = document.getElementById('heroTitle');
    const heroSlogan = document.getElementById('heroSlogan');

    // Split slogan into individual characters
    if (heroSlogan) {
        const text = heroSlogan.textContent;
        heroSlogan.innerHTML = '';
        for (const char of text) {
            const span = document.createElement('span');
            span.classList.add('char');
            span.textContent = char === ' ' ? '\u00A0' : char;
            heroSlogan.appendChild(span);
        }
    }

    // Trigger hero animations with stagger
    setTimeout(() => {
        if (heroTitle) heroTitle.classList.add('animate');
    }, 300);

    setTimeout(() => {
        const chars = heroSlogan?.querySelectorAll('.char');
        if (chars) {
            chars.forEach((char, i) => {
                setTimeout(() => char.classList.add('visible'), i * 40);
            });
        }
    }, 800);


    // ——————————————————————————————
    // 2. Navigation Scroll Effect
    // ——————————————————————————————
    const nav = document.getElementById('nav');

    const handleNavScroll = () => {
        if (window.scrollY > 60) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll(); // Check initial state


    // ——————————————————————————————
    // 3. Smooth Scroll Navigation
    // ——————————————————————————————
    const navLinks = document.querySelectorAll('.nav__link');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });


    // ——————————————————————————————
    // 4. Mobile Hamburger Menu
    // ——————————————————————————————
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-menu__link');

    const toggleMobileMenu = () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    };

    hamburger.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);

            // Close menu first
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';

            // Then scroll
            setTimeout(() => {
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }, 300);
        });
    });


    // ——————————————————————————————
    // 5. Scroll Reveal (Intersection Observer)
    // ——————————————————————————————
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

});
