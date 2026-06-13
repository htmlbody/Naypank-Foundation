/* ========================================
   NayePankh Foundation — Main JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // ========== THEME TOGGLE ==========
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Check for saved theme or system preference
    const savedTheme = localStorage.getItem('nayepankh-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        html.setAttribute('data-theme', 'dark');
    }
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('nayepankh-theme', newTheme);
    });

    // ========== NAVBAR SCROLL EFFECT ==========
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add scrolled class
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Back to top button
        if (currentScroll > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
        
        lastScroll = currentScroll;
    });
    
    // Back to top click
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ========== MOBILE MENU ==========
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');
    
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });
    
    // Close mobile menu on link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // ========== ACTIVE NAV LINK ON SCROLL ==========
    const sections = document.querySelectorAll('section[id]');
    const navLinksAll = document.querySelectorAll('.nav-link');
    const navIndicator = document.querySelector('.nav-indicator');
    
    function updateNavIndicator() {
        const activeLink = document.querySelector('.nav-link.active');
        if (activeLink && navIndicator) {
            const parentLi = activeLink.parentElement;
            navIndicator.style.width = `${parentLi.offsetWidth}px`;
            navIndicator.style.left = `${parentLi.offsetLeft}px`;
        }
    }
    
    function updateActiveLink() {
        const scrollPos = window.pageYOffset + 150;
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            
            if (scrollPos >= top && scrollPos < bottom) {
                navLinksAll.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
        
        updateNavIndicator();
    }
    
    // Initial call and resize binding
    setTimeout(updateNavIndicator, 100);
    window.addEventListener('resize', updateNavIndicator);
    window.addEventListener('scroll', updateActiveLink);

    // ========== SCROLL ANIMATIONS (Intersection Observer) ==========
    const animateElements = document.querySelectorAll('[data-animate]');
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, parseInt(delay));
                animationObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animateElements.forEach(el => animationObserver.observe(el));

    // ========== ANIMATED COUNTERS ==========
    function formatNumber(num) {
        if (num >= 100000) {
            return (num / 100000).toFixed(0) + ' Lakh+';
        } else if (num >= 1000) {
            return num.toLocaleString('en-IN') + '+';
        }
        return num.toLocaleString('en-IN') + '+';
    }
    
    function animateCounter(element, target) {
        const duration = 2000;
        const startTime = performance.now();
        const startVal = 0;
        
        function easeOutExpo(t) {
            return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        }
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutExpo(progress);
            const current = Math.round(startVal + (target - startVal) * easedProgress);
            
            element.textContent = formatNumber(current);
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }
    
    // Observe counter elements
    const counterElements = document.querySelectorAll('[data-count]');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counterElements.forEach(el => counterObserver.observe(el));

    // ========== IMPACT BAR ANIMATION ==========
    const impactCards = document.querySelectorAll('.impact-card');
    
    const impactObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, 300);
                impactObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    impactCards.forEach(card => impactObserver.observe(card));

    // ========== HERO PARTICLES ==========
    const particlesContainer = document.getElementById('heroParticles');
    
    function createParticles() {
        const particleCount = window.innerWidth < 768 ? 12 : 25;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (4 + Math.random() * 4) + 's';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.width = (2 + Math.random() * 4) + 'px';
            particle.style.height = particle.style.width;
            
            // Randomize colors
            const colors = ['var(--primary-400)', 'var(--secondary-400)', '#f59e0b', 'var(--primary-300)'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            particlesContainer.appendChild(particle);
        }
    }
    
    createParticles();
    
    // ========== AREA OF INTEREST TOGGLE ==========
    const interestSelect = document.getElementById('interest');
    const otherInterestGroup = document.getElementById('otherInterestGroup');
    const otherInterestInput = document.getElementById('otherInterest');

    interestSelect.addEventListener('change', () => {
        if (interestSelect.value === 'other') {
            otherInterestGroup.style.display = 'block';
            otherInterestInput.required = true;
            otherInterestGroup.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
            otherInterestGroup.style.display = 'none';
            otherInterestInput.required = false;
        }
    });

    // ========== VOLUNTEER FORM ==========
    const volunteerForm = document.getElementById('volunteerForm');
    const formSuccess = document.getElementById('formSuccess');
    const submitBtn = document.getElementById('submitBtn');
    
    volunteerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Button loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="loading-spinner"></span> Submitting...';
        
        // Simulate submission
        setTimeout(() => {
            volunteerForm.style.display = 'none';
            formSuccess.classList.add('show');
            
            // Re-init lucide icons for success icon
            lucide.createIcons();
        }, 1500);
    });

    // ========== SMOOTH SCROLL FOR NAV LINKS ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ========== PARALLAX EFFECT ON HERO ORBS ==========
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const orbs = document.querySelectorAll('.hero-gradient-orb');
                
                orbs.forEach((orb, i) => {
                    const speed = 0.15 + (i * 0.05);
                    orb.style.transform = `translateY(${scrolled * speed}px)`;
                });
                
                ticking = false;
            });
            ticking = true;
        }
    });

    // ========== INPUT FOCUS ANIMATIONS ==========
    const inputWrappers = document.querySelectorAll('.input-wrapper');
    
    inputWrappers.forEach(wrapper => {
        const input = wrapper.querySelector('input, select, textarea');
        if (input) {
            input.addEventListener('focus', () => {
                wrapper.classList.add('focused');
            });
            input.addEventListener('blur', () => {
                wrapper.classList.remove('focused');
            });
        }
    });

    console.log('%c🧡 NayePankh Foundation', 'font-size: 20px; font-weight: bold; color: #f97316;');
    console.log('%cService to mankind is the service to God.', 'font-size: 12px; color: #a8a29e;');
});
