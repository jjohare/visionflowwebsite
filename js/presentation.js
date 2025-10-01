import { animate, stagger, createTimeline } from '../../anime/dist/bundles/anime.esm.js';

// State
let currentSlide = 1;
const totalSlides = 10;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializePresentation();
    setupScrollListener();
    setupParticles();
    animateSlide(1);
});

// Initialize Presentation
function initializePresentation() {
    updateSlideCounter(1);
    setupIntersectionObserver();
}

// Setup Intersection Observer for Scroll-Triggered Animations
function setupIntersectionObserver() {
    const options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const slideNum = parseInt(entry.target.dataset.slide);
                currentSlide = slideNum;
                updateSlideCounter(slideNum);
                updateScrollProgress(slideNum);
                animateSlide(slideNum);
            }
        });
    }, options);

    document.querySelectorAll('.slide').forEach(slide => {
        observer.observe(slide);
    });
}

// Setup Scroll Listener
function setupScrollListener() {
    const container = document.querySelector('.presentation-scroll-container');

    container.addEventListener('scroll', () => {
        const scrollPercentage = (container.scrollTop / (container.scrollHeight - container.clientHeight)) * 100;
        document.querySelector('.scroll-progress-fill').style.width = `${scrollPercentage}%`;

        // Hide scroll hint after first scroll
        if (scrollPercentage > 5) {
            document.querySelector('.scroll-hint').style.opacity = '0';
        }
    });
}

// Update Slide Counter
function updateSlideCounter(slideNum) {
    document.querySelector('.current-slide').textContent = slideNum;
}

// Update Scroll Progress
function updateScrollProgress(slideNum) {
    const progress = (slideNum / totalSlides) * 100;
    anime({
        targets: '.scroll-progress-fill',
        width: `${progress}%`,
        easing: 'easeOutQuad',
        duration: 500
    });
}

// Animate Slide Content
function animateSlide(slideNum) {
    const slide = document.querySelector(`[data-slide="${slideNum}"]`);
    const content = slide.querySelector('.slide-content');

    // Reset and show content
    animate(content, {
        opacity: [0, 1],
        translateY: [50, 0],
        duration: 800,
        ease: 'out(3)'
    });

    // Slide-specific animations
    switch(slideNum) {
        case 1:
            animateSlide1(slide);
            break;
        case 2:
            animateSlide2(slide);
            break;
        case 3:
            animateSlide3(slide);
            break;
        case 4:
            animateSlide4(slide);
            break;
        case 5:
            animateSlide5(slide);
            break;
        case 6:
            animateSlide6(slide);
            break;
        case 7:
            animateSlide7(slide);
            break;
        case 8:
            animateSlide8(slide);
            break;
        case 9:
            animateSlide9(slide);
            break;
        case 10:
            animateSlide10(slide);
            break;
    }
}

// Slide 1: Hero Animation
function animateSlide1(slide) {
    // Animate logo rings
    anime({
        targets: slide.querySelectorAll('.logo-ring'),
        scale: [0, 1],
        opacity: [0, 1],
        duration: 1200,
        delay: anime.stagger(200),
        easing: 'easeOutElastic(1, .5)'
    });

    // Animate title words
    anime({
        targets: slide.querySelectorAll('.hero-title .word'),
        translateY: [-50, 0],
        opacity: [0, 1],
        duration: 800,
        delay: anime.stagger(100, {start: 400}),
        easing: 'easeOutExpo'
    });

    // Animate subtitle
    anime({
        targets: slide.querySelector('.hero-subtitle'),
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        delay: 1200,
        easing: 'easeOutQuad'
    });

    // Animate metric cards with count-up
    anime({
        targets: slide.querySelectorAll('.metric-card'),
        scale: [0, 1],
        opacity: [0, 1],
        duration: 600,
        delay: anime.stagger(150, {start: 1500}),
        easing: 'easeOutBack'
    });

    // Count up numbers
    setTimeout(() => {
        countUpNumbers(slide);
    }, 1500);

    // Pulse orbs
    anime({
        targets: slide.querySelectorAll('.gradient-orb'),
        scale: [0.8, 1.2],
        opacity: [0.2, 0.4],
        duration: 3000,
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutQuad'
    });
}

// Slide 2: Problem Animation
function animateSlide2(slide) {
    // Glitch title effect
    anime({
        targets: slide.querySelector('.slide-title'),
        translateX: [
            {value: -10, duration: 100},
            {value: 10, duration: 100},
            {value: 0, duration: 100}
        ],
        opacity: [0, 1],
        delay: 300,
        easing: 'linear'
    });

    // Animate problem cards
    anime({
        targets: slide.querySelectorAll('.problem-card'),
        translateY: [100, 0],
        opacity: [0, 1],
        duration: 800,
        delay: anime.stagger(150, {start: 600}),
        easing: 'easeOutExpo'
    });

    // Animate blocked diagram nodes
    anime({
        targets: slide.querySelectorAll('.blocked-node'),
        scale: [0, 1],
        opacity: [0, 1],
        duration: 600,
        delay: anime.stagger(100, {start: 1400}),
        easing: 'easeOutBack'
    });

    // Animate blocked center
    anime({
        targets: slide.querySelector('.blocked-center'),
        scale: [0, 1],
        rotate: [0, 360],
        opacity: [0, 1],
        duration: 800,
        delay: 2000,
        easing: 'easeOutElastic(1, .5)'
    });
}

// Slide 3: Solution Animation
function animateSlide3(slide) {
    // Shine title
    anime({
        targets: slide.querySelector('.slide-title'),
        translateY: [-50, 0],
        opacity: [0, 1],
        duration: 1000,
        easing: 'easeOutExpo'
    });

    // Animate pillar items
    anime({
        targets: slide.querySelectorAll('.pillar-item'),
        translateX: [-100, 0],
        opacity: [0, 1],
        duration: 800,
        delay: anime.stagger(200, {start: 400}),
        easing: 'easeOutExpo'
    });

    // Pop in checkmarks
    anime({
        targets: slide.querySelectorAll('.pillar-check'),
        scale: [0, 1],
        rotate: [0, 360],
        duration: 600,
        delay: anime.stagger(200, {start: 600}),
        easing: 'easeOutElastic(1, .8)'
    });

    // Animate comparison table rows
    anime({
        targets: slide.querySelectorAll('.comparison-table tbody tr'),
        translateX: [50, 0],
        opacity: [0, 1],
        duration: 600,
        delay: anime.stagger(100, {start: 1200}),
        easing: 'easeOutQuad'
    });
}

// Slide 4: Pillars Animation
function animateSlide4(slide) {
    // Animate pillar cards
    anime({
        targets: slide.querySelectorAll('.pillar-card'),
        translateY: [100, 0],
        rotateY: [-15, 0],
        opacity: [0, 1],
        duration: 1000,
        delay: anime.stagger(200, {start: 400}),
        easing: 'easeOutExpo'
    });

    // Spin icons
    anime({
        targets: slide.querySelectorAll('.icon-3d'),
        rotate: [0, 360],
        duration: 1200,
        delay: anime.stagger(200, {start: 800}),
        easing: 'easeOutBack'
    });

    // Animate tags
    anime({
        targets: slide.querySelectorAll('.tag'),
        scale: [0, 1],
        opacity: [0, 1],
        duration: 400,
        delay: anime.stagger(50, {start: 1400}),
        easing: 'easeOutBack'
    });
}

// Slide 5: Visualization Deep Dive
function animateSlide5(slide) {
    // Animate feature boxes
    anime({
        targets: slide.querySelectorAll('.feature-box'),
        scale: [0.5, 1],
        opacity: [0, 1],
        duration: 800,
        delay: anime.stagger(150, {start: 400}),
        easing: 'easeOutElastic(1, .6)'
    });

    // Animate feature numbers
    anime({
        targets: slide.querySelectorAll('.feature-number'),
        translateY: [-30, 0],
        opacity: [0, 1],
        duration: 600,
        delay: anime.stagger(150, {start: 700}),
        easing: 'easeOutExpo'
    });

    // Pulse effect
    anime({
        targets: slide.querySelectorAll('.feature-pulse'),
        scale: [1, 1.5],
        opacity: [0.2, 0],
        duration: 2000,
        delay: anime.stagger(400, {start: 1200}),
        loop: true,
        easing: 'easeOutQuad'
    });
}

// Slide 6: Intelligence Deep Dive
function animateSlide6(slide) {
    // Animate workflow steps
    anime({
        targets: slide.querySelectorAll('.workflow-step'),
        translateY: [50, 0],
        opacity: [0, 1],
        duration: 600,
        delay: anime.stagger(150, {start: 400}),
        easing: 'easeOutExpo'
    });

    // Animate arrows
    anime({
        targets: slide.querySelectorAll('.workflow-arrow'),
        scale: [0, 1],
        opacity: [0, 1],
        duration: 400,
        delay: anime.stagger(150, {start: 500}),
        easing: 'easeOutBack'
    });

    // Animate mini agents
    anime({
        targets: slide.querySelectorAll('.mini-agent'),
        scale: [0, 1],
        rotate: [0, 360],
        duration: 600,
        delay: anime.stagger(100, {start: 1200}),
        easing: 'easeOutElastic(1, .8)'
    });

    // Animate feature items
    anime({
        targets: slide.querySelectorAll('.feature-item'),
        translateX: [-50, 0],
        opacity: [0, 1],
        duration: 600,
        delay: anime.stagger(100, {start: 1500}),
        easing: 'easeOutQuad'
    });
}

// Slide 7: Collaboration Deep Dive
function animateSlide7(slide) {
    // Animate collab cards
    anime({
        targets: slide.querySelectorAll('.collab-card'),
        translateY: [80, 0],
        rotateX: [45, 0],
        opacity: [0, 1],
        duration: 800,
        delay: anime.stagger(150, {start: 400}),
        easing: 'easeOutExpo'
    });

    // Scale icons
    anime({
        targets: slide.querySelectorAll('.collab-icon'),
        scale: [0, 1],
        rotate: [0, 360],
        duration: 800,
        delay: anime.stagger(150, {start: 600}),
        easing: 'easeOutElastic(1, .7)'
    });
}

// Slide 8: Architecture Animation
function animateSlide8(slide) {
    // Animate performance rows
    anime({
        targets: slide.querySelectorAll('.perf-row'),
        translateX: [-100, 0],
        opacity: [0, 1],
        duration: 600,
        delay: anime.stagger(100, {start: 400}),
        easing: 'easeOutExpo'
    });

    // Pulse highlight metrics
    anime({
        targets: slide.querySelectorAll('.perf-metric.highlight'),
        scale: [1, 1.1],
        color: ['#ffff00', '#00ffff'],
        duration: 1500,
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutQuad'
    });

    // Animate mini diagrams
    anime({
        targets: slide.querySelectorAll('.mini-diagram'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 800,
        delay: anime.stagger(200, {start: 1200}),
        easing: 'easeOutBack'
    });

    // Animate actor nodes
    anime({
        targets: slide.querySelectorAll('.actor-node'),
        translateY: [-20, 0],
        opacity: [0, 1],
        duration: 600,
        delay: anime.stagger(100, {start: 1600}),
        easing: 'easeOutExpo'
    });
}

// Slide 9: Use Cases Animation
function animateSlide9(slide) {
    // Animate use case cards with rotation
    anime({
        targets: slide.querySelectorAll('.use-case-card'),
        translateY: [100, 0],
        rotateZ: [-10, 0],
        opacity: [0, 1],
        duration: 800,
        delay: anime.stagger(150, {start: 400}),
        easing: 'easeOutExpo'
    });

    // Scale icons
    anime({
        targets: slide.querySelectorAll('.use-case-icon'),
        scale: [0, 1],
        rotate: [0, 360],
        duration: 1000,
        delay: anime.stagger(150, {start: 700}),
        easing: 'easeOutElastic(1, .6)'
    });
}

// Slide 10: CTA Animation
function animateSlide10(slide) {
    // Animate title
    anime({
        targets: slide.querySelector('.cta-title'),
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 800,
        easing: 'easeOutExpo'
    });

    // Animate terminal window
    anime({
        targets: slide.querySelector('.terminal-window'),
        translateY: [100, 0],
        scale: [0.9, 1],
        opacity: [0, 1],
        duration: 1000,
        delay: 400,
        easing: 'easeOutExpo'
    });

    // Type effect for terminal lines
    setTimeout(() => {
        typeTerminalLines(slide);
    }, 1000);

    // Animate CTA buttons
    anime({
        targets: slide.querySelectorAll('.cta-btn'),
        translateY: [50, 0],
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 600,
        delay: anime.stagger(150, {start: 2000}),
        easing: 'easeOutBack'
    });

    // Pulse primary button
    anime({
        targets: slide.querySelector('.cta-btn.primary'),
        scale: [1, 1.05],
        boxShadow: [
            '0 10px 30px rgba(0, 255, 255, 0.3)',
            '0 15px 50px rgba(0, 255, 255, 0.6)'
        ],
        duration: 1500,
        direction: 'alternate',
        loop: true,
        easing: 'easeInOutQuad'
    });

    // Animate final tagline
    anime({
        targets: slide.querySelector('.tagline-text'),
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        delay: 2500,
        easing: 'easeOutExpo'
    });

    // Animate underline
    anime({
        targets: slide.querySelector('.tagline-underline'),
        width: [0, 200],
        duration: 800,
        delay: 3000,
        easing: 'easeOutExpo'
    });
}

// Count Up Numbers
function countUpNumbers(slide) {
    const metrics = slide.querySelectorAll('.metric-value[data-target]');

    metrics.forEach(metric => {
        const target = parseInt(metric.dataset.target);
        anime({
            targets: metric,
            innerHTML: [0, target],
            duration: 2000,
            round: 1,
            easing: 'easeOutExpo'
        });
    });
}

// Type Terminal Lines
function typeTerminalLines(slide) {
    const lines = slide.querySelectorAll('.terminal-line .command');

    lines.forEach((line, index) => {
        const text = line.textContent;
        line.textContent = '';
        line.style.opacity = '1';

        let charIndex = 0;
        const typeInterval = setInterval(() => {
            if (charIndex < text.length) {
                line.textContent += text[charIndex];
                charIndex++;
            } else {
                clearInterval(typeInterval);
            }
        }, 50);

        setTimeout(() => {}, index * 800);
    });
}

// Setup Particle Canvas
function setupParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedX = Math.random() * 0.3 - 0.15;
            this.speedY = Math.random() * 0.3 - 0.15;
            this.color = Math.random() > 0.5 ? 'rgba(59, 130, 246, 0.4)' : 'rgba(139, 92, 246, 0.4)';
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.globalAlpha = 0.3;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        // Draw connections
        particles.forEach((a, i) => {
            particles.slice(i + 1).forEach(b => {
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    ctx.strokeStyle = 'rgba(59, 130, 246, 0.1)';
                    ctx.globalAlpha = 0.1 * (1 - distance / 120);
                    ctx.lineWidth = 0.3;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animateParticles);
    }

    animateParticles();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}
