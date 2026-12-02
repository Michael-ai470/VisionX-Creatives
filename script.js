// VisionX Creative Agency JavaScript

// Scroll-Triggered Section Animations
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.section');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });

    sections.forEach(section => observer.observe(section));

    // Light/Dark Mode Toggle
    const lightToggle = document.getElementById('light-toggle');
    lightToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            lightToggle.classList.remove('fa-moon');
            lightToggle.classList.add('fa-sun');
        } else {
            lightToggle.classList.remove('fa-sun');
            lightToggle.classList.add('fa-moon');
        }
    });

    // Responsive Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('.nav');
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('nav-open');
    });

    // Smooth Scroll and Active State on Click
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetSection = document.getElementById(link.getAttribute('href').substring(1));
            if (!targetSection) return;
            e.preventDefault();
            window.scrollTo({ top: targetSection.offsetTop - 70, behavior: 'smooth' });

            // Update active state immediately on click, and close the mobile menu
            navLinks.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
            nav.classList.remove('nav-open');
        });
    });
});
