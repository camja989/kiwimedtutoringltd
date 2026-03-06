/* ========================================
   KiwiMed Tutoring LTD — script.js
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // Navbar scroll border + active link
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 20);

        const pos = window.scrollY + 80;
        document.querySelectorAll('section[id]').forEach(section => {
            const link = document.querySelector(`.nav-link[href="#${section.id}"]`);
            if (!link) return;
            link.classList.toggle('active',
                pos >= section.offsetTop && pos < section.offsetTop + section.offsetHeight
            );
        });
    }, { passive: true });

    // Mobile Nav Toggle
    const navToggle = document.getElementById('navToggle');
    const navLinks  = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        navToggle.classList.toggle('active', isOpen);
    });

    // Close mobile nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });


    // ----------------------------------------
    // Smooth scroll for anchor links
    // ----------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const href = anchor.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = navbar.offsetHeight;
                const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
                window.scrollTo({ top: targetTop, behavior: 'smooth' });
            }
        });
    });


    // ----------------------------------------
    // Animated stat counters (hero section)
    // ----------------------------------------
    const counters = document.querySelectorAll('.stat-number[data-target]');
    let countersStarted = false;

    const animateCounter = (el) => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const duration = 1800;
        const start = performance.now();

        const step = (timestamp) => {
            const elapsed = timestamp - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = target;
        };

        requestAnimationFrame(step);
    };

    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersStarted) {
                countersStarted = true;
                counters.forEach(counter => animateCounter(counter));
            }
        });
    }, { threshold: 0.4 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) heroObserver.observe(heroStats);


    // ----------------------------------------
    // Scroll-in animations (Why section points)
    // ----------------------------------------
    const whyPoints = document.querySelectorAll('.why-point[data-animate]');

    const whyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, i * 120);
                whyObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    whyPoints.forEach(el => whyObserver.observe(el));


    // Contact form (demo)
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.textContent = 'Sending…';
            setTimeout(() => {
                btn.disabled = false;
                btn.textContent = 'Send Message';
                formSuccess.classList.add('show');
                contactForm.reset();
                setTimeout(() => formSuccess.classList.remove('show'), 5000);
            }, 1400);
        });
    }

});
