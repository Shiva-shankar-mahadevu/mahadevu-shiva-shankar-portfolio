// Portfolio JavaScript - Mahadevu Shiva Shankar

document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio JS loaded');
    
    // Initialize all functionality in correct order
    initSmoothScrolling(); // This needs to be first
    initNavigation();
    initHeroAnimations();
    initScrollAnimations();
    initCounterAnimations();
    initSkillBarAnimations();
    initContactForm();
    initMobileEnhancements();
    initParticleSystem();
    
    // Loading complete
    document.body.classList.add('loaded');
});

// Enhanced Smooth Scrolling - Fixed version
function initSmoothScrolling() {
    console.log('Initializing smooth scrolling');
    
    // Handle ALL navigation links including CTA buttons
    const allLinks = document.querySelectorAll('a[href^="#"], [data-scroll-target], .nav-link');
    const ctaButtons = document.querySelectorAll('[data-scroll-target]');
    
    console.log('Found navigation elements:', allLinks.length);
    console.log('Found CTA buttons:', ctaButtons.length);
    
    // Set up CTA buttons specifically
    ctaButtons.forEach((button, index) => {
        console.log(`Setting up CTA button ${index}:`, button);
        
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const targetId = this.getAttribute('data-scroll-target');
            console.log('CTA button clicked, target:', targetId);
            
            if (targetId) {
                scrollToSection(targetId);
                
                // Visual feedback
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }
        });
    });
    
    // Set up navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link, index) => {
        console.log(`Setting up nav link ${index}:`, link);
        
        link.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const href = this.getAttribute('href');
            const targetId = href ? href.replace('#', '') : '';
            console.log('Nav link clicked, target:', targetId);
            
            if (targetId) {
                scrollToSection(targetId);
            }
        });
    });
    
    function scrollToSection(sectionId) {
        console.log('Attempting to scroll to section:', sectionId);
        
        const targetElement = document.getElementById(sectionId);
        console.log('Target element found:', !!targetElement);
        
        if (targetElement) {
            const navHeight = 70; // Fixed nav height
            const elementTop = targetElement.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = Math.max(0, elementTop - navHeight);
            
            console.log('Scrolling to position:', offsetPosition);
            console.log('Current scroll position:', window.pageYOffset);
            
            // Use smooth scroll with fallback
            if ('scrollBehavior' in document.documentElement.style) {
                window.scrollTo({
                    top: offsetPosition,
                    left: 0,
                    behavior: 'smooth'
                });
            } else {
                // Fallback for older browsers
                smoothScrollTo(offsetPosition);
            }
            
            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            const navToggle = document.querySelector('.nav-toggle');
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
            
            // Update active link
            setTimeout(() => {
                updateActiveNavLink();
            }, 100);
        } else {
            console.error('Target element not found:', sectionId);
        }
    }
    
    // Fallback smooth scroll function
    function smoothScrollTo(targetY) {
        const startY = window.pageYOffset;
        const difference = targetY - startY;
        const startTime = performance.now();
        const duration = 800;
        
        function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            
            window.scrollTo(0, startY + (difference * easeProgress));
            
            if (progress < 1) {
                requestAnimationFrame(step);
            }
        }
        
        requestAnimationFrame(step);
    }
}

// Navigation Functions
function initNavigation() {
    console.log('Initializing navigation');
    
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    console.log('Nav elements:', { navToggle, navMenu, navLinksCount: navLinks.length });
    
    if (navToggle && navMenu) {
        // Mobile menu toggle
        navToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const isActive = navMenu.classList.contains('active');
            console.log('Toggling mobile menu, currently active:', isActive);
            
            if (isActive) {
                closeMenu();
            } else {
                openMenu();
            }
        });
        
        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                console.log('Nav link clicked, closing menu');
                setTimeout(() => closeMenu(), 100);
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                closeMenu();
            }
        });
        
        function openMenu() {
            console.log('Opening mobile menu');
            navMenu.classList.add('active');
            navToggle.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        
        function closeMenu() {
            console.log('Closing mobile menu');
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    // Active section highlighting with throttled scroll
    let ticking = false;
    
    function updateActiveSection() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateActiveNavLink();
                ticking = false;
            });
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    
    // Initial call
    setTimeout(() => updateActiveNavLink(), 500);
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    let current = '';
    const scrollPosition = window.pageYOffset + 200; // Offset for fixed header
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition <= sectionBottom) {
            current = section.getAttribute('id');
        }
    });
    
    // Special case for top of page
    if (window.pageYOffset < 100) {
        current = 'home';
    }
    
    console.log('Current section:', current);
    
    // Update active states
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Hero Animations
function initHeroAnimations() {
    console.log('Initializing hero animations');
    
    const typingText = document.querySelector('.typing-text');
    const rotatingText = document.querySelector('.rotating-text');
    
    if (!typingText) {
        console.error('Typing text element not found');
        return;
    }
    
    // Typing animation
    const name = "Mahadevu Shiva Shankar";
    let charIndex = 0;
    
    function typeWriter() {
        if (charIndex < name.length) {
            typingText.textContent += name.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 100);
        } else {
            // Start rotating text after typing is complete
            setTimeout(startRotatingText, 800);
        }
    }
    
    // Clear any existing text and start typing
    typingText.textContent = '';
    setTimeout(typeWriter, 500); // Small delay before starting
    
    // Rotating text animation
    function startRotatingText() {
        if (!rotatingText) {
            console.error('Rotating text element not found');
            return;
        }
        
        const roles = [
            "Software Engineer",
            "Full Stack Developer", 
            "Problem Solver",
            "Tech Enthusiast"
        ];
        let currentRoleIndex = 0;
        
        function rotateText() {
            // Fade out
            rotatingText.style.opacity = '0';
            rotatingText.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                // Change text
                rotatingText.textContent = roles[currentRoleIndex];
                currentRoleIndex = (currentRoleIndex + 1) % roles.length;
                
                // Fade in
                rotatingText.style.opacity = '1';
                rotatingText.style.transform = 'translateY(0)';
            }, 300);
        }
        
        // Set initial role and style
        rotatingText.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        rotatingText.textContent = roles[0];
        rotatingText.style.opacity = '1';
        currentRoleIndex = 1;
        
        // Start rotation
        setInterval(rotateText, 3000);
    }
}

// Scroll Animations with Intersection Observer
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Optional: Remove observer after animation for performance
                if (entry.target.classList.contains('animate-once')) {
                    observer.unobserve(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Elements to animate
    const animatedElements = [
        { selector: '.section-title', animation: 'fade-in' },
        { selector: '.about-text', animation: 'slide-in-left' },
        { selector: '.about-stats', animation: 'slide-in-right' },
        { selector: '.skill-category', animation: 'fade-in' },
        { selector: '.project-card', animation: 'fade-in' },
        { selector: '.timeline-item', animation: 'slide-in-left' },
        { selector: '.achievement-item', animation: 'fade-in' },
        { selector: '.contact-info', animation: 'slide-in-left' },
        { selector: '.contact-form', animation: 'slide-in-right' }
    ];
    
    animatedElements.forEach(({ selector, animation }) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((element, index) => {
            if (element) {
                element.classList.add(animation);
                element.style.transitionDelay = `${index * 0.1}s`;
                observer.observe(element);
            }
        });
    });
}

// Counter Animations
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length === 0) return;
    
    const observerOptions = {
        threshold: 0.7,
        rootMargin: '0px'
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                
                if (!isNaN(target) && !counter.classList.contains('counted')) {
                    counter.classList.add('counted');
                    animateCounter(counter, target);
                    counterObserver.unobserve(counter);
                }
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(counter, target) {
    let current = 0;
    const increment = target / 60; // 60 frames for smooth animation
    const duration = 2000;
    const stepTime = duration / 60;
    
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format number display
        const displayValue = Math.floor(current);
        if (target >= 100) {
            counter.textContent = displayValue + '+';
        } else {
            counter.textContent = displayValue;
        }
    }, stepTime);
}

// Skill Bar Animations
function initSkillBarAnimations() {
    const skillBars = document.querySelectorAll('.skill-progress');
    if (skillBars.length === 0) return;
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.getAttribute('data-width');
                
                if (width && !skillBar.classList.contains('animated')) {
                    skillBar.classList.add('animated');
                    
                    // Animate width with delay
                    setTimeout(() => {
                        skillBar.style.width = width + '%';
                    }, 300);
                    
                    skillObserver.unobserve(skillBar);
                }
            }
        });
    }, observerOptions);
    
    skillBars.forEach(skillBar => {
        skillObserver.observe(skillBar);
    });
}

// Enhanced Contact Form
function initContactForm() {
    console.log('Initializing contact form');
    
    const form = document.querySelector('.contact-form');
    
    if (!form) {
        console.error('Contact form not found');
        return;
    }
    
    const inputs = form.querySelectorAll('input, textarea');
    const submitBtn = form.querySelector('button[type="submit"]');
    
    console.log('Form elements:', { form, inputCount: inputs.length, submitBtn });
    
    // Fix input functionality
    inputs.forEach((input, index) => {
        console.log(`Setting up input ${index}:`, input);
        
        // Ensure inputs are properly enabled
        input.disabled = false;
        input.readOnly = false;
        
        // Focus and blur events
        input.addEventListener('focus', function() {
            console.log('Input focused:', this.name);
            this.parentNode.classList.add('focused');
            this.style.borderColor = 'var(--color-primary)';
            this.style.boxShadow = '0 0 0 3px rgba(var(--color-teal-500-rgb), 0.1)';
        });
        
        input.addEventListener('blur', function() {
            console.log('Input blurred:', this.name);
            this.parentNode.classList.remove('focused');
            this.style.borderColor = 'var(--color-border)';
            this.style.boxShadow = '';
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            console.log('Input changed:', this.name, this.value);
            clearFieldError(this);
        });
        
        // Test input functionality
        input.addEventListener('keydown', function(e) {
            console.log('Key pressed in input:', this.name, e.key);
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Form submitted');
        
        const formData = new FormData(form);
        const data = {
            name: formData.get('name')?.trim() || '',
            email: formData.get('email')?.trim() || '',
            subject: formData.get('subject')?.trim() || '',
            message: formData.get('message')?.trim() || ''
        };
        
        console.log('Form data:', data);
        
        // Clear previous errors
        clearAllErrors();
        
        // Validation
        let hasErrors = false;
        
        if (!data.name) {
            showFieldError('name', 'Name is required');
            hasErrors = true;
        }
        
        if (!data.email) {
            showFieldError('email', 'Email is required');
            hasErrors = true;
        } else if (!isValidEmail(data.email)) {
            showFieldError('email', 'Please enter a valid email address');
            hasErrors = true;
        }
        
        if (!data.message) {
            showFieldError('message', 'Message is required');
            hasErrors = true;
        } else if (data.message.length < 10) {
            showFieldError('message', 'Message must be at least 10 characters');
            hasErrors = true;
        }
        
        if (hasErrors) {
            showNotification('Please fix the errors above', 'error');
            return;
        }
        
        // Submit form
        submitForm(data);
    });
    
    function submitForm(data) {
        if (!submitBtn) return;
        
        const originalText = submitBtn.innerHTML;
        
        // Loading state
        submitBtn.innerHTML = `
            <span>Sending...</span>
            <svg class="btn-icon animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12a9 9 0 11-6.219-8.56"/>
            </svg>
        `;
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            form.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }
    
    function validateField(field) {
        const value = field.value.trim();
        const name = field.name;
        
        clearFieldError(field);
        
        if (name === 'email' && value && !isValidEmail(value)) {
            showFieldError(name, 'Please enter a valid email address');
            return false;
        }
        
        return true;
    }
    
    function showFieldError(fieldName, message) {
        const field = document.querySelector(`[name="${fieldName}"]`);
        if (!field) return;
        
        field.style.borderColor = 'var(--color-error)';
        field.style.boxShadow = '0 0 0 3px rgba(var(--color-error-rgb), 0.1)';
        
        // Remove existing error
        clearFieldError(field);
        
        // Add error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
            <span>${message}</span>
        `;
        errorDiv.style.cssText = `
            color: var(--color-error);
            font-size: var(--font-size-sm);
            margin-top: var(--space-4);
            display: flex;
            align-items: center;
            gap: var(--space-4);
        `;
        
        field.parentNode.appendChild(errorDiv);
    }
    
    function clearFieldError(field) {
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
    }
    
    function clearAllErrors() {
        const errorMessages = document.querySelectorAll('.field-error');
        errorMessages.forEach(error => error.remove());
        
        inputs.forEach(input => {
            input.style.borderColor = 'var(--color-border)';
            input.style.boxShadow = '';
        });
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    
    const icon = type === 'success' ? 
        `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20,6 9,17 4,12"/>
        </svg>` :
        `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
        </svg>`;
    
    notification.innerHTML = `
        <div class="notification-content">
            ${icon}
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Styles
    const bgColor = type === 'success' ? 'var(--color-success)' : 'var(--color-error)';
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 400px;
        font-size: var(--font-size-sm);
    `;
    
    const content = notification.querySelector('.notification-content');
    content.style.cssText = `
        display: flex;
        align-items: center;
        gap: 12px;
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        line-height: 1;
        margin-left: auto;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close functionality
    const closeNotification = () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    };
    
    closeBtn.addEventListener('click', closeNotification);
    
    // Auto close
    setTimeout(closeNotification, 5000);
}

// Mobile Enhancements
function initMobileEnhancements() {
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isTouchDevice) {
        document.body.classList.add('touch-device');
        
        // Add touch feedback for interactive elements
        const interactiveElements = document.querySelectorAll(
            '.project-card, .skill-category, .stat-item, .achievement-item, .btn'
        );
        
        interactiveElements.forEach(element => {
            element.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            }, { passive: true });
            
            element.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }, { passive: true });
        });
    }
    
    // Viewport height fix for mobile
    function setVH() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setVH();
    window.addEventListener('resize', debounce(setVH, 100));
}

// Particle System
function initParticleSystem() {
    const particleContainer = document.querySelector('.particles');
    
    if (!particleContainer) return;
    
    // Create floating particles
    for (let i = 0; i < 8; i++) {
        createParticle(particleContainer, i);
    }
    
    function createParticle(container, index) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        
        const size = Math.random() * 4 + 2;
        const opacity = Math.random() * 0.4 + 0.1;
        const duration = Math.random() * 20 + 15;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(var(--color-teal-300-rgb), ${opacity});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatParticle ${duration}s ease-in-out infinite;
            animation-delay: ${delay}s;
            pointer-events: none;
        `;
        
        container.appendChild(particle);
    }
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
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

// Performance Optimizations
document.addEventListener('visibilitychange', function() {
    const isVisible = !document.hidden;
    const particles = document.querySelectorAll('.floating-particle');
    
    particles.forEach(particle => {
        particle.style.animationPlayState = isVisible ? 'running' : 'paused';
    });
});

// Initialize everything when DOM is ready
console.log('Portfolio application initialized successfully');

// Debug function to test scrolling manually
window.testScroll = function(sectionId) {
    console.log('Testing scroll to:', sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
        const navHeight = 70;
        const elementTop = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = Math.max(0, elementTop - navHeight);
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
};