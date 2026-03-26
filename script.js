// ========== Mobile Navigation ========== 
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ========== Scroll Animations ========== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// ========== Form Validation & Submission ========== 
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validation
        if (!name) {
            showAlert('يرجى إدخال الاسم', 'error');
            return;
        }

        if (!phone || phone.length < 9) {
            showAlert('يرجى إدخال رقم هاتف صحيح', 'error');
            return;
        }

        if (!message) {
            showAlert('يرجى إدخال الرسالة', 'error');
            return;
        }

        // Success message
        showAlert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً', 'success');

        // Reset form
        contactForm.reset();

        // Optional: Send to backend
        // You can uncomment and modify this to send data to your server
        // sendFormData(name, phone, message);
    });
}

// ========== Alert Function ========== 
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 2000;
        animation: slideInRight 0.3s ease;
        background: ${type === 'success' ? '#25d366' : '#ff6b6b'};
        max-width: 400px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    `;

    document.body.appendChild(alertDiv);

    setTimeout(() => {
        alertDiv.style.opacity = '0';
        alertDiv.style.transition = 'opacity 0.3s ease';
        setTimeout(() => alertDiv.remove(), 300);
    }, 4000);
}

// ========== Smooth Scroll for Links ========== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== Navbar Scroll Effect ========== 
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        navbar.style.boxShadow = 'none';
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ========== Testimonials Slider ========== 
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');

function showTestimonial(index) {
    testimonials.forEach((card, i) => {
        card.style.opacity = i === index ? '1' : '0.5';
        card.style.transform = i === index ? 'scale(1)' : 'scale(0.95)';
        card.style.transition = 'all 0.3s ease';
    });
}

// Auto-rotate testimonials every 5 seconds
if (testimonials.length > 0) {
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }, 5000);

    showTestimonial(0);
}

// ========== CTA Button Click Handler ========== 
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function(e) {
        // Add ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);

        // Navigate to contact page if it's the "انضم الآن" button
        if (this.textContent.includes('انضم الآن')) {
            setTimeout(() => {
                window.location.href = 'contact.html';
            }, 300);
        }
    });
});

// ========== Plan Card Selection ========== 
document.querySelectorAll('.plan-button').forEach(button => {
    button.addEventListener('click', function() {
        const planName = this.parentElement.querySelector('h3').textContent;
        showAlert(`تم اختيار خطة: ${planName}. يرجى تعبئة نموذج التواصل لتأكيد الاشتراك`, 'success');
        setTimeout(() => {
            window.location.href = 'contact.html';
        }, 2000);
    });
});

// ========== Active Link Highlighting ========== 
function setActiveLink() {
    const currentLocation = location.pathname.split('/').pop() || 'index.html';
    const menuItems = document.querySelectorAll('.nav-links a');

    menuItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === currentLocation) {
            item.classList.add('active');
        }
    });
}

setActiveLink();

// ========== Counter Animation ========== 
function animateCounters() {
    const counters = document.querySelectorAll('.advantage-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        let current = 0;
        const increment = target / 30;

        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current).toString().padStart(2, '0');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toString().padStart(2, '0');
            }
        };

        updateCounter();
    });
}

// Trigger counter animation when page loads
window.addEventListener('load', animateCounters);

// ========== Service Cards Hover Effect ========== 
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) rotate(1deg)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotate(0deg)';
    });
});

// ========== Lazy Loading Images ========== 
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ========== Parallax Effect ========== 
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.backgroundPosition = `center ${scrolled * 0.5}px`;
    }
});

// ========== Form Input Focus Effect ========== 
document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'translateX(-5px)';
    });

    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'translateX(0)';
    });
});

// ========== Send Form Data Function (Optional Backend Integration) ========== 
function sendFormData(name, phone, message) {
    // This function can be used to send data to your backend
    // Example using Fetch API:
    /*
    fetch('/api/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: name,
            phone: phone,
            message: message,
            timestamp: new Date().toISOString()
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
    })
    .catch((error) => {
        console.error('Error:', error);
    });
    */
}

// ========== Page Load Animation ========== 
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in animation to body
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);

    // Initialize AOS-like scroll animations
    initScrollAnimations();
});

// ========== Advanced Scroll Animations ========== 
function initScrollAnimations() {
    const elements = document.querySelectorAll('section, .trainer-card, .plan-card, .service-card');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        scrollObserver.observe(el);
    });
}

// ========== Keyboard Navigation ========== 
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape' && hamburger && navLinks.classList.contains('active')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// ========== Console Welcome Message ========== 
console.log('%c جيم الأبطال', 'font-size: 24px; color: #c1192a; font-weight: bold;');
console.log('%c مرحباً بك في موقعنا!', 'font-size: 16px; color: #ff6b35;');
console.log('للمزيد من المعلومات، يرجى زيارة صفحة التواصل');