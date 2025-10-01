// Presentation with anime.js integration
import { animate, stagger, utils, createTimeline } from '../anime/dist/bundles/anime.esm.js';

// State
let currentSlide = 1;
const totalSlides = 10;
let isScrolling = false;
let scrollTimeout;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializePresentation();
    setupScrollListener();
    setupParticles();
    animateInitialElements();
});

// Initialize Presentation
function initializePresentation() {
    updateSlideCounter(1);

    // Immediately show and animate the first slide
    const firstSlide = document.querySelector('.slide[data-slide="1"]');
    if (firstSlide && !firstSlide.classList.contains('slide-visible')) {
        firstSlide.classList.add('slide-visible');
        animateSlideContent(firstSlide, 1);
    }

    setupIntersectionObserver();
}

// Setup Intersection Observer for Scroll-Triggered Animations
function setupIntersectionObserver() {
    const options = {
        root: null,
        rootMargin: '-20% 0px -20% 0px',
        threshold: [0, 0.1, 0.3, 0.5, 0.7, 0.9, 1.0]
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
                const slideNum = parseInt(entry.target.dataset.slide);

                // Prevent redundant updates
                if (currentSlide !== slideNum) {
                    currentSlide = slideNum;
                    updateSlideCounter(slideNum);

                    // Trigger slide-specific animations
                    if (!entry.target.classList.contains('slide-visible')) {
                        entry.target.classList.add('slide-visible');
                        animateSlideContent(entry.target, slideNum);
                    }
                }
            }
        });
    }, options);

    document.querySelectorAll('.slide').forEach(slide => {
        observer.observe(slide);
    });
}

// Setup Scroll Listener with debouncing
function setupScrollListener() {
    const container = document.querySelector('.presentation-scroll-container');
    if (!container) return;

    let lastScrollTop = 0;

    container.addEventListener('scroll', (e) => {
        // Prevent scroll interference
        if (isScrolling) return;

        const currentScrollTop = container.scrollTop;
        const scrollPercentage = (currentScrollTop / (container.scrollHeight - container.clientHeight)) * 100;

        // Update progress bar smoothly
        requestAnimationFrame(() => {
            const progressFill = document.querySelector('.scroll-progress-fill');
            if (progressFill) {
                progressFill.style.width = `${scrollPercentage}%`;
            }
        });

        // Hide scroll hint after first scroll
        if (scrollPercentage > 5) {
            const scrollHint = document.querySelector('.scroll-hint');
            if (scrollHint && scrollHint.style.opacity !== '0') {
                animate(scrollHint, {
                    opacity: 0,
                    duration: 400,
                    ease: 'outQuad'
                });
            }
        }

        lastScrollTop = currentScrollTop;

        // Clear previous timeout
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            isScrolling = false;
        }, 150);
    }, { passive: true });
}

// Update Slide Counter with animation
function updateSlideCounter(slideNum) {
    const counterEl = document.querySelector('.current-slide');
    if (!counterEl) return;

    animate(counterEl, {
        scale: [1, 1.3, 1],
        duration: 500,
        ease: 'outElastic'
    });

    counterEl.textContent = slideNum;
}

// Animate initial elements on page load
function animateInitialElements() {
    // Animate hero logo rings
    const rings = document.querySelectorAll('.logo-ring');
    if (rings.length > 0) {
        animate(rings, {
            scale: [0, 1],
            opacity: [0, 1],
            rotate: [0, 360],
            duration: 1200,
            delay: stagger(150),
            ease: 'outExpo'
        });
    }

    // Animate hero title words
    const words = document.querySelectorAll('.hero-title .word');
    if (words.length > 0) {
        animate(words, {
            translateY: [60, 0],
            opacity: [0, 1],
            duration: 900,
            delay: stagger(80, { start: 400 }),
            ease: 'outExpo'
        });
    }

    // Animate metric cards
    const metricCards = document.querySelectorAll('.metric-card');
    if (metricCards.length > 0) {
        animate(metricCards, {
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 800,
            delay: stagger(100, { start: 1000 }),
            ease: 'outBack'
        });

        // Animate metric values counting up
        animateMetricValues();
    }
}

// Animate metric values counting up
function animateMetricValues() {
    const metricValues = document.querySelectorAll('.metric-value[data-target]');

    metricValues.forEach(el => {
        const target = parseInt(el.dataset.target);
        const obj = { value: 0 };

        animate(obj, {
            value: target,
            duration: 2000,
            delay: 1200,
            ease: 'outExpo',
            update: () => {
                el.textContent = Math.round(obj.value);
            }
        });
    });
}

// Slide-specific animations triggered on scroll
function animateSlideContent(slideEl, slideNum) {
    // Remove previous animations
    const animatableElements = slideEl.querySelectorAll('[data-animated]');
    animatableElements.forEach(el => el.removeAttribute('data-animated'));

    switch(slideNum) {
        case 1:
            // Hero slide - already animated on load
            break;

        case 2:
            // Problem slide - stagger problem cards
            const problemCards = slideEl.querySelectorAll('.problem-card');
            if (problemCards.length > 0) {
                animate(problemCards, {
                    translateY: [40, 0],
                    opacity: [0, 1],
                    rotate: [-2, 0],
                    duration: 700,
                    delay: stagger(120, { from: 'center' }),
                    ease: 'outExpo'
                });
            }

            // Animate blocked diagram nodes
            const blockedNodes = slideEl.querySelectorAll('.blocked-node');
            if (blockedNodes.length > 0) {
                animate(blockedNodes, {
                    scale: [0, 1],
                    rotate: [180, 0],
                    duration: 600,
                    delay: stagger(80, { start: 400 }),
                    ease: 'outBack'
                });
            }
            break;

        case 3:
            // Solution slide - animate pillars
            const pillarItems = slideEl.querySelectorAll('.pillar-item');
            if (pillarItems.length > 0) {
                animate(pillarItems, {
                    translateX: [-100, 0],
                    opacity: [0, 1],
                    duration: 800,
                    delay: stagger(150),
                    ease: 'outExpo'
                });
            }

            // Animate comparison table rows
            const tableRows = slideEl.querySelectorAll('tbody tr');
            if (tableRows.length > 0) {
                animate(tableRows, {
                    translateX: [-60, 0],
                    opacity: [0, 1],
                    duration: 600,
                    delay: stagger(100, { start: 600 }),
                    ease: 'outQuad'
                });
            }
            break;

        case 4:
            // Three pillars - animate pillar cards with 3D effect
            const pillarCards = slideEl.querySelectorAll('.pillar-card');
            if (pillarCards.length > 0) {
                animate(pillarCards, {
                    scale: [0.7, 1],
                    rotateY: [-90, 0],
                    opacity: [0, 1],
                    duration: 900,
                    delay: stagger(200, { from: 'center' }),
                    ease: 'outExpo'
                });

                // Animate tags within each pillar
                const tags = slideEl.querySelectorAll('.tag');
                animate(tags, {
                    scale: [0, 1],
                    duration: 500,
                    delay: stagger(50, { start: 800 }),
                    ease: 'outBack'
                });
            }
            break;

        case 5:
            // Visualization slide - animate feature boxes
            const featureBoxes = slideEl.querySelectorAll('.feature-box');
            if (featureBoxes.length > 0) {
                animate(featureBoxes, {
                    translateY: [80, 0],
                    scale: [0.8, 1],
                    opacity: [0, 1],
                    duration: 800,
                    delay: stagger(120, { from: 'center', grid: [2, 2] }),
                    ease: 'outExpo'
                });

                // Pulse animation for feature numbers
                const featureNumbers = slideEl.querySelectorAll('.feature-number');
                animate(featureNumbers, {
                    scale: [1, 1.2, 1],
                    duration: 1000,
                    delay: stagger(150, { start: 600 }),
                    ease: 'inOutQuad',
                    loop: true,
                    alternate: true
                });
            }
            break;

        case 6:
            // Intelligence slide - animate workflow
            const workflowSteps = slideEl.querySelectorAll('.workflow-step');
            if (workflowSteps.length > 0) {
                animate(workflowSteps, {
                    scale: [0, 1],
                    translateY: [-30, 0],
                    opacity: [0, 1],
                    duration: 600,
                    delay: stagger(120),
                    ease: 'outBack'
                });
            }

            const workflowArrows = slideEl.querySelectorAll('.workflow-arrow');
            if (workflowArrows.length > 0) {
                animate(workflowArrows, {
                    translateX: [-20, 0],
                    opacity: [0, 1],
                    duration: 400,
                    delay: stagger(120, { start: 200 }),
                    ease: 'outQuad'
                });
            }

            // Animate mini agents
            const miniAgents = slideEl.querySelectorAll('.mini-agent');
            if (miniAgents.length > 0) {
                animate(miniAgents, {
                    rotate: [0, 360],
                    scale: [0, 1],
                    duration: 800,
                    delay: stagger(100, { start: 400 }),
                    ease: 'outBack'
                });
            }

            // Animate feature items
            const featureItems = slideEl.querySelectorAll('.feature-item');
            if (featureItems.length > 0) {
                animate(featureItems, {
                    translateX: [-60, 0],
                    opacity: [0, 1],
                    duration: 700,
                    delay: stagger(120, { start: 800 }),
                    ease: 'outExpo'
                });
            }
            break;

        case 7:
            // Collaboration slide - animate collab cards
            const collabCards = slideEl.querySelectorAll('.collab-card');
            if (collabCards.length > 0) {
                animate(collabCards, {
                    scale: [0.5, 1],
                    rotate: [-10, 0],
                    opacity: [0, 1],
                    duration: 800,
                    delay: stagger(130, { from: 'center', grid: [2, 2] }),
                    ease: 'outElastic'
                });
            }
            break;

        case 8:
            // Architecture slide - animate performance rows
            const perfRows = slideEl.querySelectorAll('.perf-row');
            if (perfRows.length > 0) {
                animate(perfRows, {
                    translateX: [-100, 0],
                    opacity: [0, 1],
                    duration: 700,
                    delay: stagger(100),
                    ease: 'outExpo'
                });
            }

            // Animate architecture diagrams
            const miniDiagrams = slideEl.querySelectorAll('.mini-diagram');
            if (miniDiagrams.length > 0) {
                animate(miniDiagrams, {
                    scale: [0.8, 1],
                    opacity: [0, 1],
                    duration: 800,
                    delay: stagger(200, { start: 600 }),
                    ease: 'outBack'
                });
            }
            break;

        case 9:
            // Use cases slide - animate use case cards
            const useCaseCards = slideEl.querySelectorAll('.use-case-card');
            if (useCaseCards.length > 0) {
                animate(useCaseCards, {
                    translateY: [60, 0],
                    rotateX: [30, 0],
                    opacity: [0, 1],
                    duration: 900,
                    delay: stagger(150, { from: 'center', grid: [2, 2] }),
                    ease: 'outExpo'
                });
            }
            break;

        case 10:
            // CTA slide - animate terminal and buttons
            const terminal = slideEl.querySelector('.terminal-window');
            if (terminal) {
                animate(terminal, {
                    scale: [0.9, 1],
                    opacity: [0, 1],
                    duration: 800,
                    ease: 'outExpo'
                });

                // Type-writer effect for terminal lines
                const terminalLines = slideEl.querySelectorAll('.terminal-line');
                if (terminalLines.length > 0) {
                    animate(terminalLines, {
                        translateX: [-20, 0],
                        opacity: [0, 1],
                        duration: 500,
                        delay: stagger(150, { start: 400 }),
                        ease: 'outQuad'
                    });
                }
            }

            // Animate CTA buttons
            const ctaButtons = slideEl.querySelectorAll('.cta-btn');
            if (ctaButtons.length > 0) {
                animate(ctaButtons, {
                    scale: [0.8, 1],
                    translateY: [40, 0],
                    opacity: [0, 1],
                    duration: 800,
                    delay: stagger(120, { start: 800 }),
                    ease: 'outBack'
                });
            }
            break;
    }
}

// Setup Particle Canvas
function setupParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 30;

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
