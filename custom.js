// Particle generation
function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        container.appendChild(particle);
    }
}

// Scroll progress bar
function updateScrollProgress() {
    const scrollProgress = document.getElementById('scrollProgress');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    scrollProgress.style.width = progress + '%';
}

// Navbar scroll effect
function updateNavbar() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Reveal elements on scroll
function revealElements() {
    const reveals = document.querySelectorAll('.reveal-element');
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

// Counter animation
function animateCounters() {
    const counters = document.querySelectorAll('[data-target]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                counter.textContent = target + '+';
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current);
            }
        }, 16);
    });
}

// Smooth scroll
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

// Mobile menu toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
}

function closeMobileMenu() {
    document.getElementById('mobileMenu').classList.remove('active');
}

// Download CV
function downloadCV() {
    alert('CV download functionality - Add your CV link here!');
    // Replace with your actual CV link:
    // window.open('path/to/your/cv.pdf', '_blank');
}

// Project functions
function openProject(projectName) {
    alert(`Opening ${projectName} project. Add your project links here!`);
    // Replace with actual project links:
    // window.open('your-project-url', '_blank');
}

function openGithub(projectName) {
    alert(`Opening GitHub for ${projectName}. Add your GitHub repo links here!`);
    // Replace with actual GitHub links:
    // window.open('https://github.com/yourusername/project', '_blank');
}

function viewAllProjects() {
    alert('View all projects - Link to your portfolio/GitHub!');
    // Replace with your GitHub profile or portfolio:
    // window.open('https://github.com/yourusername', '_blank');
}

// Contact form
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    console.log('Form submitted:', data);

    // You can integrate with a backend API or email service here
    // Example: Send to your backend or use EmailJS
    alert('Thank you! Your message has been sent. I\'ll get back to you soon!');
    this.reset();
});

// Initialize
window.addEventListener('load', () => {
    createParticles();
    animateCounters();
    revealElements();
});

window.addEventListener('scroll', () => {
    updateScrollProgress();
    updateNavbar();
    revealElements();
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});