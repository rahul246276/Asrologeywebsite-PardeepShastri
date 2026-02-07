// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('hidden');
}

// Scroll reveal animations
window.addEventListener('scroll', () => {
    const reveals = document.querySelectorAll('.scroll-reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        } else {
            element.classList.remove('active');
        }
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.parallax-bg');
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Smooth Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // Close mobile menu if open
        const mobileMenu = document.getElementById('mobileMenu');
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
        }
    }
}

// Product Carousel Navigation
function scrollProducts(direction) {
    const carousel = document.getElementById('productCarousel');
    const scrollAmount = 320; // Width of one product card + gap
    
    if (direction === 'left') {
        carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

// Testimonial Slider
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.testimonial-dot');

function showTestimonial(index) {
    // Hide all testimonials
    testimonials.forEach(testimonial => {
        testimonial.classList.add('hidden');
    });
    
    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('bg-saffron');
        dot.classList.add('bg-gray-300');
    });
    
    // Show current testimonial
    testimonials[index].classList.remove('hidden');
    
    // Add active class to current dot
    dots[index].classList.remove('bg-gray-300');
    dots[index].classList.add('bg-saffron');
    
    currentTestimonial = index;
}

// Auto-rotate testimonials
function autoRotateTestimonials() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

// Start auto-rotation
setInterval(autoRotateTestimonials, 5000);

// Form Submission Handler
function handleSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const name = event.target.querySelector('input[type="text"]').value;
    const phone = event.target.querySelector('input[type="tel"]').value;
    const email = event.target.querySelector('input[type="email"]').value;
    const service = event.target.querySelector('select').value;
    const message = event.target.querySelector('textarea').value;
    
    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 animate-pulse';
    successMessage.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-check-circle mr-3 text-xl"></i>
            <div>
                <h4 class="font-bold">Thank you, ${name}!</h4>
                <p class="text-sm">We'll contact you soon about your ${service} consultation.</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(successMessage);
    
    // Reset form
    event.target.reset();
    
    // Remove message after 5 seconds
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
    
    // Log form data (in production, this would be sent to a server)
    console.log('Form submitted:', { name, phone, email, service, message });
}

// Newsletter Subscription Handler
function handleNewsletter(event) {
    event.preventDefault();
    
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'fixed top-20 right-4 bg-gold text-maroon px-6 py-4 rounded-lg shadow-lg z-50 animate-pulse';
    successMessage.innerHTML = `
        <div class="flex items-center">
            <i class="fas fa-heart mr-3 text-xl"></i>
            <div>
                <h4 class="font-bold">Thank you for subscribing!</h4>
                <p class="text-sm">You'll receive spiritual insights at ${email}</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(successMessage);
    
    // Reset form
    event.target.reset();
    
    // Remove message after 5 seconds
    setTimeout(() => {
        successMessage.remove();
    }, 5000);
    
    // Log subscription (in production, this would be sent to a server)
    console.log('Newsletter subscription:', email);
}

// Add scroll animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all service cards and sections
    const animatedElements = document.querySelectorAll('.group, section > div > div');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add hover effects to service cards
function addServiceCardEffects() {
    const serviceCards = document.querySelectorAll('.group');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Add parallax effect to hero section
function addParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('#home');
        
        if (heroSection) {
            heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// Add typing effect to hero heading
function addTypingEffect() {
    const heroHeading = document.querySelector('#home h1 .text-gradient');
    if (heroHeading) {
        const text = heroHeading.textContent;
        heroHeading.textContent = '';
        let index = 0;
        
        function typeWriter() {
            if (index < text.length) {
                heroHeading.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 50);
            }
        }
        
        // Start typing after page loads
        setTimeout(typeWriter, 1000);
    }
}

// FAQ Toggle Function
function toggleFAQ(id) {
    const content = document.getElementById(`faq-content-${id}`);
    const icon = document.getElementById(`faq-icon-${id}`);
    
    if (content.classList.contains('hidden')) {
        content.classList.remove('hidden');
        icon.style.transform = 'rotate(180deg)';
    } else {
        content.classList.add('hidden');
        icon.style.transform = 'rotate(0deg)';
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add scroll animations
    addScrollAnimations();
    
    // Add service card effects
    addServiceCardEffects();
    
    // Add parallax effect
    addParallaxEffect();
    
    // Add typing effect
    addTypingEffect();
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
    
    // Add active navigation highlighting
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('nav a[href^="#"]');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('text-saffron', 'font-semibold');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('text-saffron', 'font-semibold');
            }
        });
    });
    
    // Add loading animation
    document.body.classList.add('loaded');
});

// Add CSS for loading animation
const style = document.createElement('style');
style.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
    
    /* Custom scrollbar */
    ::-webkit-scrollbar {
        width: 10px;
    }
    
    ::-webkit-scrollbar-track {
        background: #f1f1f1;
    }
    
    ::-webkit-scrollbar-thumb {
        background: linear-gradient(135deg, #FF9933, #800020);
        border-radius: 5px;
    }
    
    ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(135deg, #800020, #FF9933);
    }
    
    /* Animation classes */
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
    
    .fade-in-up {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    /* Pulse animation for CTA buttons */
    @keyframes pulse {
        0% {
            box-shadow: 0 0 0 0 rgba(255, 153, 51, 0.7);
        }
        70% {
            box-shadow: 0 0 0 10px rgba(255, 153, 51, 0);
        }
        100% {
            box-shadow: 0 0 0 0 rgba(255, 153, 51, 0);
        }
    }
    
    .pulse {
        animation: pulse 2s infinite;
    }
`;
document.head.appendChild(style);
