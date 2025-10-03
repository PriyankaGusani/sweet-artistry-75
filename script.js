// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileNavigation();
    initGallerySlider();
    initLightbox();
    initScrollToTop();
    initScrollAnimations();
    initContactForm();
    initSmoothScrolling();
    initParallaxEffects();
    initTestimonialSlider();
    initHeroSlider();
    initCounterAnimation();
    initSprinkleAnimation();
});

// Mobile Navigation
function initMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

// Gallery Slider
function initGallerySlider() {
    const slider = document.getElementById('gallerySlider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const slides = document.querySelectorAll('.gallery-slide');
    
    if (!slider || slides.length === 0) return;
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoSlideInterval;
    
    function updateSlider() {
        const slideWidth = 100 / 5; // 5 slides visible, each takes 20% width
        const translateX = -currentSlide * slideWidth;
        slider.style.transform = `translateX(${translateX}%)`;
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
    }
    
    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 3000); // Auto slide every 3 seconds
    }
    
    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }
    
    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            stopAutoSlide();
            nextSlide();
            startAutoSlide();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            stopAutoSlide();
            prevSlide();
            startAutoSlide();
        });
    }
    
    // Pause auto-slide on hover
    const sliderContainer = document.querySelector('.gallery-slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', stopAutoSlide);
        sliderContainer.addEventListener('mouseleave', startAutoSlide);
    }
    
    // Initialize slider position
    updateSlider();
    
    // Start auto-sliding
    startAutoSlide();
}

// Lightbox Functionality
function initLightbox() {
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const galleryImages = document.querySelectorAll('.gallery-slide img');
    
    let currentImageIndex = 0;
    let imageSources = [];
    
    // Collect all image sources
    galleryImages.forEach((img, index) => {
        imageSources.push(img.src);
        img.addEventListener('click', () => {
            currentImageIndex = index;
            openLightbox(img.src, img.alt);
        });
    });
    
    function openLightbox(src, alt) {
        if (lightboxImage && lightboxModal) {
            lightboxImage.src = src;
            lightboxImage.alt = alt;
            lightboxModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeLightbox() {
        if (lightboxModal) {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
    
    function showNextImage() {
        if (lightboxImage && imageSources.length > 0) {
            currentImageIndex = (currentImageIndex + 1) % imageSources.length;
            lightboxImage.src = imageSources[currentImageIndex];
        }
    }
    
    function showPrevImage() {
        if (lightboxImage && imageSources.length > 0) {
            currentImageIndex = (currentImageIndex - 1 + imageSources.length) % imageSources.length;
            lightboxImage.src = imageSources[currentImageIndex];
        }
    }
    
    // Event listeners
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightboxNext) {
        lightboxNext.addEventListener('click', showNextImage);
    }
    
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', showPrevImage);
    }
    
    // Close lightbox when clicking outside
    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                closeLightbox();
            }
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightboxModal && lightboxModal.classList.contains('active')) {
            switch(e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowRight':
                    showNextImage();
                    break;
                case 'ArrowLeft':
                    showPrevImage();
                    break;
            }
        }
    });
}

// Scroll to Top Functionality
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    const heroSection = document.querySelector('.hero');
    
    if (!scrollToTopBtn || !heroSection) return;
    
    // Show/hide scroll to top button based on scroll position
    function toggleScrollToTop() {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        const scrollPosition = window.pageYOffset;
        
        if (scrollPosition > heroBottom) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    }
    
    // Handle scroll to top click
    scrollToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Listen for scroll events
    window.addEventListener('scroll', toggleScrollToTop);
    
    // Initial check
    toggleScrollToTop();
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add staggered animation for service cards
                if (entry.target.classList.contains('service-card')) {
                    const cards = entry.target.parentElement.children;
                    Array.from(cards).forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animation = `slideInUp 0.6s ease forwards ${index * 0.1}s`;
                        }, 100);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.service-card, .gallery-item, .testimonial, .feature');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Form Handling - Removed (replaced with email client integration)

// Smooth Scrolling
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Parallax Effects
function initParallaxEffects() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-cake, .floating-elements');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Testimonial Slider
function initTestimonialSlider() {
    const slider = document.getElementById('testimonialsSlider');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    
    if (!slider || !prevBtn || !nextBtn) return;
    
    let currentSlide = 0;
    const totalSlides = slider.children.length;
    let autoSlideInterval;
    
    
    // Update slider position
    function updateSlider() {
        const slides = document.querySelectorAll('.testimonial-slide');
        
        // Remove active class from all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Add active class to current slide
        if (slides[currentSlide]) {
            slides[currentSlide].classList.add('active');
        }
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
        
    }
    
    // Next slide
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }
    
    // Previous slide
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
    }
    
    // Go to specific slide
    function goToSlide(slideIndex) {
        currentSlide = slideIndex;
        updateSlider();
    }
    
    // Auto slide
    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }
    
    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }
    
    // Event listeners
    nextBtn.addEventListener('click', () => {
        nextSlide();
        stopAutoSlide();
        startAutoSlide();
    });
    
    prevBtn.addEventListener('click', () => {
        prevSlide();
        stopAutoSlide();
        startAutoSlide();
    });
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            stopAutoSlide();
            startAutoSlide();
        });
    });
    
    // Pause auto-slide on hover
    slider.addEventListener('mouseenter', stopAutoSlide);
    slider.addEventListener('mouseleave', startAutoSlide);
    
    // Touch/swipe support
    let startX = 0;
    let endX = 0;
    
    slider.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        stopAutoSlide();
    });
    
    slider.addEventListener('touchend', (e) => {
        endX = e.changedTouches[0].clientX;
        const diffX = startX - endX;
        
        if (Math.abs(diffX) > 50) { // Minimum swipe distance
            if (diffX > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        
        startAutoSlide();
    });
    
    // Initialize
    updateSlider();
    startAutoSlide();
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Navbar scroll effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'linear-gradient(135deg, #F8E8E8 0%, #F0E0E0 100%)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'linear-gradient(135deg, #F8E8E8 0%, #F0E0E0 100%)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Initialize navbar scroll effect
initNavbarScroll();


// Add loading animation to images
function initImageLoading() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.animation = 'fadeIn 0.5s ease forwards';
        });
        
        img.addEventListener('error', function() {
            this.style.display = 'none';
            console.warn('Image failed to load:', this.src);
        });
    });
}

// Initialize image loading
initImageLoading();

// Add hover effects to service cards
function initServiceCardHover() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize service card hover effects
initServiceCardHover();

// Add typing effect to hero title
function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid #FF8BA7';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                heroTitle.style.borderRight = 'none';
            }
        };
        
        // Start typing effect after a delay
        setTimeout(typeWriter, 500);
    }
}

// Initialize typing effect
initTypingEffect();

// Add particle effect to hero section
function initParticleEffect() {
    const hero = document.querySelector('.hero');
    
    if (hero) {
        // Create floating particles
        for (let i = 0; i < 20; i++) {
            createParticle(hero);
        }
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: #FF8BA7;
        border-radius: 50%;
        opacity: 0.6;
        pointer-events: none;
        animation: floatParticle 6s infinite linear;
    `;
    
    // Random position and animation delay
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 6 + 's';
    
    container.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.remove();
        }
    }, 6000);
}

// Initialize particle effect
initParticleEffect();

// Add CSS for particle animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes floatParticle {
        0% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.6;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

document.head.appendChild(particleStyle);

// Performance optimization: Throttle scroll events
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
    }
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(function() {
    // Scroll-based animations and effects
    const scrolled = window.pageYOffset;
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        if (scrolled > 100) {
            navbar.style.background = 'linear-gradient(135deg, #F8E8E8 0%, #F0E0E0 100%)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'linear-gradient(135deg, #F8E8E8 0%, #F0E0E0 100%)';
            navbar.style.boxShadow = 'none';
        }
    }
}, 16)); // 60fps

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
    
    // Arrow keys for gallery navigation
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const activeFilter = document.querySelector('.filter-btn.active');
        const filterBtns = document.querySelectorAll('.filter-btn');
        
        if (activeFilter) {
            const currentIndex = Array.from(filterBtns).indexOf(activeFilter);
            let newIndex;
            
            if (e.key === 'ArrowLeft') {
                newIndex = currentIndex > 0 ? currentIndex - 1 : filterBtns.length - 1;
            } else {
                newIndex = currentIndex < filterBtns.length - 1 ? currentIndex + 1 : 0;
            }
            
            filterBtns[newIndex].click();
        }
    }
});

// Add touch support for mobile
function initTouchSupport() {
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    document.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next filter
                const activeFilter = document.querySelector('.filter-btn.active');
                const filterBtns = document.querySelectorAll('.filter-btn');
                const currentIndex = Array.from(filterBtns).indexOf(activeFilter);
                const nextIndex = currentIndex < filterBtns.length - 1 ? currentIndex + 1 : 0;
                filterBtns[nextIndex].click();
            } else {
                // Swipe right - previous filter
                const activeFilter = document.querySelector('.filter-btn.active');
                const filterBtns = document.querySelectorAll('.filter-btn');
                const currentIndex = Array.from(filterBtns).indexOf(activeFilter);
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : filterBtns.length - 1;
                filterBtns[prevIndex].click();
            }
        }
    }
}

// Initialize touch support
initTouchSupport();

// Add preloader
function initPreloader() {
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = `
        <div class="preloader-content">
            <div class="preloader-spinner"></div>
            <p>Loading Sweet Artistry...</p>
        </div>
    `;
    
    preloader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #FFF8F0;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        transition: opacity 0.5s ease;
    `;
    
    document.body.appendChild(preloader);
    
    // Hide preloader after page loads
    window.addEventListener('load', function() {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.remove(), 500);
        }, 1000);
    });
}

// Initialize preloader
initPreloader();

// Sprinkle Animation
function initSprinkleAnimation() {
    const sprinkleContainer = document.getElementById('sprinkleContainer');
    if (!sprinkleContainer) return;
    
    // Create sprinkles
    function createSprinkle() {
        const sprinkle = document.createElement('div');
        sprinkle.className = 'sprinkle';
        
        // Random position and animation delay
        sprinkle.style.left = Math.random() * 100 + '%';
        sprinkle.style.animationDelay = Math.random() * 8 + 's';
        
        // Random color variation
        const colors = [
            'linear-gradient(45deg, #FF8BA7, #FFD700)',
            'linear-gradient(45deg, #8B5A8B, #FFB6C1)',
            'linear-gradient(45deg, #FFD700, #FF8BA7)',
            'linear-gradient(45deg, #FFB6C1, #8B5A8B)',
            'linear-gradient(45deg, #FF8BA7, #FFB6C1)'
        ];
        sprinkle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        sprinkleContainer.appendChild(sprinkle);
        
        // Remove sprinkle after animation completes
        setTimeout(() => {
            if (sprinkle.parentNode) {
                sprinkle.remove();
            }
        }, 12000); // Match the longest animation duration
    }
    
    // Create sweet treat icons
    function createSweetIcon() {
        const sweetIcon = document.createElement('i');
        
        // Random sweet treat type
        const sweetTypes = [
            { class: 'fas fa-birthday-cake cake', icon: '🎂' },
            { class: 'fas fa-ice-cream ice-cream', icon: '🍦' },
            { class: 'fas fa-cookie-bite cookie', icon: '🍪' },
            { class: 'fas fa-candy-cane chocolate', icon: '🍫' },
            { class: 'fas fa-star cake', icon: '⭐' },
            { class: 'fas fa-heart cake', icon: '💖' }
        ];
        
        const randomType = sweetTypes[Math.floor(Math.random() * sweetTypes.length)];
        sweetIcon.className = `sweet-icon ${randomType.class.split(' ')[2]}`;
        sweetIcon.innerHTML = randomType.icon;
        
        // Random position and animation delay
        sweetIcon.style.left = Math.random() * 100 + '%';
        sweetIcon.style.animationDelay = Math.random() * 10 + 's';
        
        // Random rotation for variety
        sweetIcon.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        sprinkleContainer.appendChild(sweetIcon);
        
        // Remove icon after animation completes
        setTimeout(() => {
            if (sweetIcon.parentNode) {
                sweetIcon.remove();
            }
        }, 13000); // Match the longest animation duration
    }
    
    // Create initial sprinkles and sweet icons
    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            createSprinkle();
        }, i * 300); // Stagger creation
    }
    
    // Create initial sweet icons
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            createSweetIcon();
        }, i * 500); // Stagger creation
    }
    
    // Continue creating sprinkles periodically
    setInterval(() => {
        if (sprinkleContainer.children.length < 35) { // Limit total elements
            createSprinkle();
        }
    }, 800);
    
    // Continue creating sweet icons periodically
    setInterval(() => {
        if (sprinkleContainer.children.length < 35) { // Limit total elements
            createSweetIcon();
        }
    }, 2000); // Less frequent than sprinkles
    
    // Performance optimization: Pause animation when not visible
    let isVisible = true;
    document.addEventListener('visibilitychange', () => {
        isVisible = !document.hidden;
        const allElements = sprinkleContainer.querySelectorAll('.sprinkle, .sweet-icon');
        allElements.forEach(element => {
            if (isVisible) {
                element.style.animationPlayState = 'running';
            } else {
                element.style.animationPlayState = 'paused';
            }
        });
    });
}

// Add preloader styles
const preloaderStyle = document.createElement('style');
preloaderStyle.textContent = `
    .preloader-content {
        text-align: center;
    }
    
    .preloader-spinner {
        width: 50px;
        height: 50px;
        border: 3px solid #FF8BA7;
        border-top: 3px solid transparent;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 20px;
    }
    
    .preloader-content p {
        color: #FF8BA7;
        font-size: 1.2rem;
        font-weight: 500;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;

document.head.appendChild(preloaderStyle);

// Hero Slider Functionality
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentSlide = 0;
    let slideInterval;
    
    // Auto-advance slides
    function startSlideShow() {
        slideInterval = setInterval(() => {
            nextSlide();
        }, 5000); // Change slide every 5 seconds
    }
    
    // Stop auto-advance
    function stopSlideShow() {
        clearInterval(slideInterval);
    }
    
    // Go to specific slide
    function goToSlide(slideIndex) {
        // Remove active class from current slide and dot
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        
        // Update current slide index
        currentSlide = slideIndex;
        
        // Ensure index is within bounds
        if (currentSlide >= slides.length) {
            currentSlide = 0;
        } else if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }
        
        // Add active class to new slide and dot
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }
    
    // Next slide
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }
    
    // Previous slide
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }
    
    // Event listeners for navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            stopSlideShow();
            prevSlide();
            startSlideShow();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            stopSlideShow();
            nextSlide();
            startSlideShow();
        });
    }
    
    // Event listeners for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            stopSlideShow();
            goToSlide(index);
            startSlideShow();
        });
    });
    
    // Pause auto-advance on hover
    const heroSlider = document.querySelector('.hero-slider');
    if (heroSlider) {
        heroSlider.addEventListener('mouseenter', stopSlideShow);
        heroSlider.addEventListener('mouseleave', startSlideShow);
    }
    
    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    if (heroSlider) {
        heroSlider.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        heroSlider.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSliderSwipe();
        });
    }
    
    function handleSliderSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next slide
                stopSlideShow();
                nextSlide();
                startSlideShow();
            } else {
                // Swipe right - previous slide
                stopSlideShow();
                prevSlide();
                startSlideShow();
            }
        }
    }
    
    // Start the slideshow
    startSlideShow();
}

// Instagram Feed Functionality - REMOVED
function initInstagramFeed() {
    // Instagram section has been removed from the website
    return;
}

// Instagram API Setup Instructions - REMOVED
function showInstagramSetupInstructions() {
    // Instagram section has been removed from the website
    return;
}

// Counter Animation
function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter-number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        updateCounter();
    };
    
    // Intersection Observer for counter animation
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                animateCounter(counter);
                counterObserver.unobserve(counter); // Only animate once
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    });
    
    // Observe all counters
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}



// Contact Form Handler
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    const whatsappBtn = document.getElementById('whatsappBtn');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission('email');
        });
    }
    
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleFormSubmission('whatsapp');
        });
    }
}

function handleFormSubmission(method) {
    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;
    
    // Basic validation
    if (!name || !email || !phone || !service || !message) {
        showFormMessage('Please fill in all fields', 'error');
        return;
    }
    
    if (method === 'email') {
        // Create email content
        const subject = `Inquiry for ${service} - ${name}`;
        const emailBody = `Hello Sweet Artistry Team,

I am interested in your ${service} services.

My Details:
- Name: ${name}
- Email: ${email}
- Phone: ${phone}
- Service: ${service}

Message:
${message}

Please contact me to discuss further details.

Best regards,
${name}`;

        // Create mailto link
        const mailtoLink = `mailto:sweet.artistry75@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
        
        // Open email client
        try {
            window.location.href = mailtoLink;
            showFormMessage('Your email client is opening with the pre-filled message. Please send the email from there.', 'success');
            
            // Reset form after a short delay
            setTimeout(() => {
                document.getElementById('contactForm').reset();
            }, 2000);
        } catch (error) {
            showFormMessage('Unable to open email client. Please contact us directly at sweet.artistry75@gmail.com', 'error');
        }
    } else if (method === 'whatsapp') {
        // Create WhatsApp message
        const whatsappMessage = `Hello Sweet Artistry Team! 

I am interested in your *${service}* services.

*My Details:*
• Name: ${name}
• Email: ${email}
• Phone: ${phone}
• Service: ${service}

*Message:*
${message}

Please contact me to discuss further details.

Best regards,
${name}`;

        // Create WhatsApp link
        const whatsappLink = `https://wa.me/918200024389?text=${encodeURIComponent(whatsappMessage)}`;
        
        // Open WhatsApp
        try {
            window.open(whatsappLink, '_blank');
            showFormMessage('WhatsApp is opening with your pre-filled message. Please send the message from there.', 'success');
            
            // Reset form after a short delay
            setTimeout(() => {
                document.getElementById('contactForm').reset();
            }, 2000);
        } catch (error) {
            showFormMessage('Unable to open WhatsApp. Please contact us directly at +91 82000 24389', 'error');
        }
    }
}

// Helper function to show form messages
function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.style.display = 'block';
        
        if (type === 'success') {
            formMessage.style.backgroundColor = '#d4edda';
            formMessage.style.color = '#155724';
            formMessage.style.border = '1px solid #c3e6cb';
        } else {
            formMessage.style.backgroundColor = '#f8d7da';
            formMessage.style.color = '#721c24';
            formMessage.style.border = '1px solid #f5c6cb';
        }
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
}

// Show setup instructions in console
showInstagramSetupInstructions();
