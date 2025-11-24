// Smooth scroll for navbar links
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Navbar active link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });

    // Parallax effect for sections
    sections.forEach(section => {
        const speed = 0.5;
        const offset = window.pageYOffset - section.offsetTop;
        section.style.backgroundPositionY = offset * speed + "px";
    });

    // Gradient color shift on scroll
    const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    document.body.style.background = `linear-gradient(135deg, rgba(42,0,78,1) ${scrollPercent*50}%, rgba(80,0,115,1) 100%)`;
});

// Fade-in animations for sections
const faders = document.querySelectorAll('.fade-in');
const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };
const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));

// Staggered project card animation
const projectCards = document.querySelectorAll('.project-card');
const projectObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('show');
            }, index * 200);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

projectCards.forEach(card => projectObserver.observe(card));
