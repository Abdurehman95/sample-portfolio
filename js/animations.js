/**
 * Advanced Animation Controller
 * Handles complex animations and visual effects
 */

class AnimationController {
    constructor() {
        this.particles = [];
        this.isAnimating = false;
        this.rafId = null;
        
        this.init();
    }
    
    init() {
        this.initParticleSystem();
        this.initFloatingElements();
        this.initParallaxEffects();
        this.initMorphingShapes();
        this.initTextAnimations();
        this.initHoverEffects();
    }
    
    /**
     * Particle System for Background Animation
     */
    initParticleSystem() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection || window.innerWidth < 768) return;
        
        const particleContainer = document.createElement('div');
        particleContainer.className = 'particles';
        heroSection.appendChild(particleContainer);
        
        // Create particles
        for (let i = 0; i < 50; i++) {
            this.createParticle(particleContainer);
        }
        
        this.animateParticles();
    }
    
    createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 6 + 2;
        const startX = Math.random() * window.innerWidth;
        const startY = window.innerHeight + 50;
        const speed = Math.random() * 3 + 1;
        const opacity = Math.random() * 0.3 + 0.1;
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${startX}px;
            top: ${startY}px;
            opacity: ${opacity};
        `;
        
        container.appendChild(particle);
        
        this.particles.push({
            element: particle,
            x: startX,
            y: startY,
            speed: speed,
            size: size
        });
    }
    
    animateParticles() {
        if (this.particles.length === 0) return;
        
        this.particles.forEach((particle, index) => {
            particle.y -= particle.speed;
            particle.element.style.transform = `translateY(${particle.y - window.innerHeight - 50}px)`;
            
            // Reset particle when it goes off screen
            if (particle.y < -50) {
                particle.y = window.innerHeight + 50;
                particle.x = Math.random() * window.innerWidth;
                particle.element.style.left = particle.x + 'px';
            }
        });
        
        this.rafId = requestAnimationFrame(() => this.animateParticles());
    }
    
    /**
     * Floating Elements Animation
     */
    initFloatingElements() {
        const floatingElements = document.querySelectorAll('.floating-icon');
        
        floatingElements.forEach((element, index) => {
            const amplitude = 20 + Math.random() * 20;
            const frequency = 0.02 + Math.random() * 0.02;
            const offset = Math.random() * Math.PI * 2;
            let time = 0;
            
            const animate = () => {
                time += frequency;
                const y = Math.sin(time + offset) * amplitude;
                const x = Math.cos(time * 0.5 + offset) * (amplitude * 0.5);
                
                element.style.transform = `translate(${x}px, ${y}px) rotate(${time * 10}deg)`;
                requestAnimationFrame(animate);
            };
            
            animate();
        });
    }
    
    /**
     * Parallax Scrolling Effects
     */
    initParallaxEffects() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        const updateParallax = () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            parallaxElements.forEach(element => {
                const speed = element.dataset.parallax || 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
        };
        
        window.addEventListener('scroll', this.throttle(updateParallax, 16));
    }
    
    /**
     * Morphing Background Shapes
     */
    initMorphingShapes() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;
        
        const morphingShape = document.createElement('div');
        morphingShape.style.cssText = `
            position: absolute;
            top: 10%;
            right: 10%;
            width: 300px;
            height: 300px;
            background: linear-gradient(45deg, rgba(0, 122, 255, 0.1), rgba(0, 212, 170, 0.1));
            border-radius: 50%;
            z-index: -1;
            filter: blur(40px);
            animation: morph 8s ease-in-out infinite;
        `;
        
        heroSection.appendChild(morphingShape);
        
        // Add morphing keyframes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes morph {
                0%, 100% {
                    border-radius: 50% 50% 50% 50%;
                    transform: rotate(0deg) scale(1);
                }
                25% {
                    border-radius: 60% 40% 30% 70%;
                    transform: rotate(90deg) scale(1.1);
                }
                50% {
                    border-radius: 30% 60% 70% 40%;
                    transform: rotate(180deg) scale(0.9);
                }
                75% {
                    border-radius: 40% 30% 60% 50%;
                    transform: rotate(270deg) scale(1.05);
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    /**
     * Advanced Text Animations
     */
    initTextAnimations() {
        const animatedTexts = document.querySelectorAll('[data-text-animation]');
        
        const textObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const animation = element.dataset.textAnimation;
                    
                    switch (animation) {
                        case 'reveal':
                            this.revealTextAnimation(element);
                            break;
                        case 'typewriter':
                            this.typewriterAnimation(element);
                            break;
                        case 'slide-up':
                            this.slideUpTextAnimation(element);
                            break;
                    }
                    
                    textObserver.unobserve(element);
                }
            });
        }, { threshold: 0.1 });
        
        animatedTexts.forEach(text => textObserver.observe(text));
    }
    
    revealTextAnimation(element) {
        const text = element.textContent;
        element.textContent = '';
        element.style.opacity = '1';
        
        const wrapper = document.createElement('span');
        wrapper.style.position = 'relative';
        element.appendChild(wrapper);
        
        text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.style.cssText = `
                opacity: 0;
                transform: translateY(20px);
                display: inline-block;
                animation: revealChar 0.6s ease forwards;
                animation-delay: ${index * 0.05}s;
            `;
            wrapper.appendChild(span);
        });
        
        // Add reveal animation CSS
        if (!document.querySelector('#reveal-char-style')) {
            const style = document.createElement('style');
            style.id = 'reveal-char-style';
            style.textContent = `
                @keyframes revealChar {
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    slideUpTextAnimation(element) {
        const lines = element.innerHTML.split('<br>');
        element.innerHTML = '';
        
        lines.forEach((line, index) => {
            const lineElement = document.createElement('div');
            lineElement.innerHTML = line;
            lineElement.style.cssText = `
                opacity: 0;
                transform: translateY(30px);
                animation: slideUpLine 0.8s ease forwards;
                animation-delay: ${index * 0.2}s;
            `;
            element.appendChild(lineElement);
        });
        
        // Add slide up animation CSS
        if (!document.querySelector('#slide-up-line-style')) {
            const style = document.createElement('style');
            style.id = 'slide-up-line-style';
            style.textContent = `
                @keyframes slideUpLine {
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    /**
     * Enhanced Hover Effects
     */
    initHoverEffects() {
        // Magnetic effect for buttons
        const magneticElements = document.querySelectorAll('.btn, .social-link, .project-card');
        
        magneticElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                const moveX = x * 0.15;
                const moveY = y * 0.15;
                
                element.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = '';
            });
        });
        
        // Tilt effect for cards
        const tiltElements = document.querySelectorAll('.project-card, .skill-category');
        
        tiltElements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = '';
            });
        });
    }
    
    /**
     * Scroll-triggered Animations with Intersection Observer
     */
    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const animationType = element.dataset.animation || 'fadeIn';
                    
                    this.triggerAnimation(element, animationType);
                    observer.unobserve(element);
                }
            });
        }, observerOptions);
        
        const animatedElements = document.querySelectorAll('[data-animation]');
        animatedElements.forEach(element => observer.observe(element));
    }
    
    triggerAnimation(element, type) {
        switch (type) {
            case 'fadeIn':
                element.style.animation = 'fadeIn 0.8s ease forwards';
                break;
            case 'slideUp':
                element.style.animation = 'slideUp 0.8s ease forwards';
                break;
            case 'scaleIn':
                element.style.animation = 'scaleIn 0.6s ease forwards';
                break;
            case 'rotateIn':
                element.style.animation = 'rotateIn 0.8s ease forwards';
                break;
        }
    }
    
    /**
     * Performance optimized throttle function
     */
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    /**
     * Cleanup animations on page unload
     */
    destroy() {
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
        }
        
        this.particles.forEach(particle => {
            if (particle.element.parentNode) {
                particle.element.parentNode.removeChild(particle.element);
            }
        });
        
        this.particles = [];
    }
}

// Initialize animation controller
let animationController;

document.addEventListener('DOMContentLoaded', () => {
    animationController = new AnimationController();
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (animationController) {
        animationController.destroy();
    }
});

/**
 * Additional Animation Utilities
 */

// Create ripple effect on click
function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple effect to buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn') || e.target.closest('.btn')) {
        const button = e.target.classList.contains('btn') ? e.target : e.target.closest('.btn');
        createRippleEffect(e, button);
    }
});

// Add CSS for ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

/**
 * Cursor Trail Effect (Desktop only)
 */
// if (window.innerWidth > 1024) {
//     const cursor = document.createElement('div');
//     cursor.className = 'custom-cursor';
//     cursor.style.cssText = `
//         position: fixed;
//         width: 20px;
//         height: 20px;
//         background: var(--primary-color);
//         border-radius: 50%;
//         pointer-events: none;
//         z-index: 9999;
//         mix-blend-mode: difference;
//         transition: transform 0.1s ease;
//     `;
//     document.body.appendChild(cursor);
    
//     document.addEventListener('mousemove', (e) => {
//         cursor.style.left = e.clientX - 10 + 'px';
//         cursor.style.top = e.clientY - 10 + 'px';
//     });
    
//     document.addEventListener('mousedown', () => {
//         cursor.style.transform = 'scale(0.8)';
//     });
    
//     document.addEventListener('mouseup', () => {
//         cursor.style.transform = 'scale(1)';
//     });
// }