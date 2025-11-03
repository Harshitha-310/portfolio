// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    
    const icon = themeToggle.querySelector('i');
    if (newTheme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
});

// Mobile Menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    icon.className = navLinks.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.querySelector('i').className = 'fas fa-bars';
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll Animations
const sections = document.querySelectorAll('section');
const footer = document.querySelector('footer');
const header = document.querySelector('header');

// Header scroll effect
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        if (window.scrollY > lastScrollY) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
            header.classList.add('visible');
        }
    } else {
        header.classList.remove('scrolled', 'visible');
    }
    lastScrollY = window.scrollY;
});

// Section animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

sections.forEach(section => {
    if (section.id !== 'home') {
        observer.observe(section);
    }
});

// Footer animation
const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            footerObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

footerObserver.observe(footer);

// Project Modals
const projectItems = document.querySelectorAll('.art-item');
const modals = document.querySelectorAll('.project-modal');
const closeButtons = document.querySelectorAll('.close-modal');

projectItems.forEach(item => {
    item.addEventListener('click', () => {
        const projectId = item.getAttribute('data-project');
        const modal = document.getElementById(`${projectId}-modal`);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = button.closest('.project-modal');
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Close modal when clicking outside
modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

// Add floating animation to some elements
document.querySelectorAll('.art-img, .work-img').forEach(el => {
    el.addEventListener('mouseenter', () => {
        el.style.animation = 'float 2s ease-in-out infinite';
    });
    
    el.addEventListener('mouseleave', () => {
        el.style.animation = '';
    });
});

// Enhanced animations for skills and awards
document.querySelectorAll('.skill-item p').forEach(skill => {
    skill.addEventListener('mouseenter', function() {
        this.style.animation = 'pulse 0.5s ease';
    });
    
    skill.addEventListener('animationend', function() {
        this.style.animation = '';
    });
});

document.querySelectorAll('.pa-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    });
});

// Preload images for better performance
const imageUrls = [
    'images/hero-profile.jpg',
    'images/about-image.jpg',
    'images/energy-trading.jpg',
    'images/maths-game.jpg',
    'images/product-landing.jpg',
    'images/cpp-projects.jpg',
    'images/data-structures.jpg',
    'images/web-apps.jpg',
    'images/responsive-design.jpg',
    'images/quote-image.jpg'
];

imageUrls.forEach(url => {
    const img = new Image();
    img.src = url;
});