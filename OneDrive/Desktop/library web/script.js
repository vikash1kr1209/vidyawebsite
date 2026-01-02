/* ============================================
   VIDYA LIBRARY - JAVASCRIPT
   ============================================ */

// Navigation Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Active link indicator
window.addEventListener('load', () => {
    updateActiveLink();
});

function updateActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Navbar background on scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 8px 30px rgba(0, 102, 204, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 102, 204, 0.1)';
    }
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        item.classList.toggle('active');
    });
});

// Gallery Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter items
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-filter') === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Lightbox Gallery
let currentLightboxImage = 0;
const lightboxImages = [];

function openLightbox(imageSrc, title) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    
    lightboxImage.src = imageSrc;
    lightboxTitle.textContent = title;
    lightbox.classList.add('active');
    
    // Store current index
    const allImages = Array.from(document.querySelectorAll('.gallery-item img'));
    currentLightboxImage = allImages.findIndex(img => img.src === imageSrc);
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
}

function nextImage() {
    const allVisibleImages = Array.from(document.querySelectorAll('.gallery-item:not([style*="display: none"]) img'));
    if (allVisibleImages.length > 0) {
        currentLightboxImage = (currentLightboxImage + 1) % allVisibleImages.length;
        const nextImg = allVisibleImages[currentLightboxImage];
        openLightbox(nextImg.src, nextImg.alt);
    }
}

function prevImage() {
    const allVisibleImages = Array.from(document.querySelectorAll('.gallery-item:not([style*="display: none"]) img'));
    if (allVisibleImages.length > 0) {
        currentLightboxImage = (currentLightboxImage - 1 + allVisibleImages.length) % allVisibleImages.length;
        const prevImg = allVisibleImages[currentLightboxImage];
        openLightbox(prevImg.src, prevImg.alt);
    }
}

// Close lightbox when clicking outside
const lightbox = document.getElementById('lightbox');
if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.classList.contains('active')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    }
});

// Billing Toggle for Membership Plans
const billingToggle = document.getElementById('billingToggle');

if (billingToggle) {
    billingToggle.addEventListener('change', () => {
        const monthlyAmounts = document.querySelectorAll('.amount.monthly');
        const yearlyAmounts = document.querySelectorAll('.amount.yearly');
        
        monthlyAmounts.forEach(el => {
            el.style.display = billingToggle.checked ? 'none' : 'inline';
        });
        
        yearlyAmounts.forEach(el => {
            el.style.display = billingToggle.checked ? 'inline' : 'none';
        });
    });
}

// Book Plan Button
function bookPlan(planName) {
    alert(`Thank you for choosing the ${planName}!\n\nYou will be redirected to our booking page.`);
    // In real implementation, redirect to booking page
    // window.location.href = 'booking.html?plan=' + encodeURIComponent(planName);
}

// Scroll to Form
function scrollToForm() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.scrollIntoView({ behavior: 'smooth' });
        document.getElementById('name').focus();
    }
}

// Contact Form Validation
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Reset errors
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
        });
        
        // Validate form
        let isValid = true;
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value.trim();
        const terms = document.getElementById('terms').checked;
        
        // Name validation
        if (name.length < 3) {
            showError('name', 'Please enter a valid name (minimum 3 characters)');
            isValid = false;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Phone validation
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(phone.replace(/\D/g, ''))) {
            showError('phone', 'Please enter a valid 10-digit phone number');
            isValid = false;
        }
        
        // Subject validation
        if (subject === '') {
            showError('subject', 'Please select a subject');
            isValid = false;
        }
        
        // Message validation
        if (message.length < 10) {
            showError('message', 'Please enter a message (minimum 10 characters)');
            isValid = false;
        }
        
        // Terms validation
        if (!terms) {
            showError('terms', 'Please agree to the terms and privacy policy');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message
            const formStatus = document.getElementById('formStatus');
            formStatus.textContent = 'Thank you! Your message has been sent successfully. We will get back to you soon.';
            formStatus.classList.add('success');
            formStatus.classList.remove('error');
            
            // Reset form
            contactForm.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                formStatus.classList.remove('success');
            }, 5000);
        }
    });
}

function showError(fieldId, errorMessage) {
    const field = document.getElementById(fieldId);
    const formGroup = field.parentElement;
    const errorElement = document.getElementById(fieldId + 'Error');
    
    formGroup.classList.add('error');
    errorElement.textContent = errorMessage;
}

// Scroll to top button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.id = 'scrollToTop';
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #0066cc 0%, #00a8cc 100%);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    z-index: 999;
    font-size: 1.2rem;
    box-shadow: 0 4px 12px rgba(0, 102, 204, 0.3);
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.style.display = 'flex';
        scrollToTopBtn.style.alignItems = 'center';
        scrollToTopBtn.style.justifyContent = 'center';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Add hover effect to scroll to top button
scrollToTopBtn.addEventListener('mouseenter', () => {
    scrollToTopBtn.style.transform = 'scale(1.1)';
    scrollToTopBtn.style.boxShadow = '0 8px 20px rgba(0, 102, 204, 0.4)';
});

scrollToTopBtn.addEventListener('mouseleave', () => {
    scrollToTopBtn.style.transform = 'scale(1)';
    scrollToTopBtn.style.boxShadow = '0 4px 12px rgba(0, 102, 204, 0.3)';
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card, .facility-card, .pricing-card, .testimonial-card, .team-member').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Counter animation
function animateCounters() {
    const statItems = document.querySelectorAll('.stat-item h3');
    
    statItems.forEach(item => {
        if (item.textContent.includes('+')) {
            const finalValue = parseInt(item.textContent);
            let currentValue = 0;
            const increment = Math.ceil(finalValue / 50);
            
            const counter = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    item.textContent = finalValue + '+';
                    clearInterval(counter);
                } else {
                    item.textContent = currentValue + '+';
                }
            }, 20);
        }
    });
}

// Trigger counter animation when stats section is visible
const statsSection = document.querySelector('.stats');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animateCounters();
            statsObserver.unobserve(statsSection);
        }
    }, { threshold: 0.5 });
    
    statsObserver.observe(statsSection);
}

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            animation: ripple 0.6s ease-out;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation to stylesheet
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '1';
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        imageObserver.observe(img);
    });
}

// Mobile menu close on outside click
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar-container')) {
        navMenu.classList.remove('active');
    }
});

// Prevent body scroll when mobile menu is open
window.addEventListener('scroll', () => {
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
});

// Page load animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

setTimeout(() => {
    document.body.style.opacity = '1';
}, 100);

// Console message
console.log('%cVIDYA LIBRARY', 'color: #0066cc; font-size: 24px; font-weight: bold;');
console.log('%cYour Peaceful Self-Study Destination', 'color: #00a8cc; font-size: 14px;');
console.log('Website designed with ❤️ for students | © 2024 VIDYA LIBRARY');
