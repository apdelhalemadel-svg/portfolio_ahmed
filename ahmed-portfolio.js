/* ===================================
   Ahmed Mohammed Mohammed Portfolio
   Interactive JavaScript - Bilingual
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Loader ----
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            document.body.style.overflow = '';
            initAnimations();
        }, 1200);
    });

    // Fallback: hide loader after 3s max
    setTimeout(() => {
        if (!loader.classList.contains('hidden')) {
            loader.classList.add('hidden');
            document.body.style.overflow = '';
            initAnimations();
        }
    }, 3000);

    // ==============================
    // Language Toggle (AR / EN)
    // ==============================
    let currentLang = 'ar';

    const langToggle = document.getElementById('langToggle');
    const langLabel = document.getElementById('langLabel');
    const htmlEl = document.documentElement;

    // Load saved language preference
    const savedLang = localStorage.getItem('amm-lang');
    if (savedLang) {
        currentLang = savedLang;
    }

    function applyLanguage(lang) {
        currentLang = lang;
        htmlEl.setAttribute('lang', lang);
        htmlEl.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        langLabel.textContent = lang === 'ar' ? 'EN' : 'عر';
        document.title = lang === 'ar'
            ? 'أحمد محمد محمد | Portfolio'
            : 'Ahmed Mohammed Mohammed | Portfolio';

        // Update all bilingual text elements
        document.querySelectorAll('[data-ar][data-en]').forEach(el => {
            const text = el.getAttribute(`data-${lang}`);
            if (text) {
                el.innerHTML = text;
            }
        });

        // Update all placeholders
        document.querySelectorAll('[data-ph-ar][data-ph-en]').forEach(el => {
            const ph = el.getAttribute(`data-ph-${lang}`);
            if (ph) {
                el.setAttribute('placeholder', ph);
            }
        });

        // Update loader text
        const loaderText = document.querySelector('.loader-text');
        if (loaderText) {
            loaderText.textContent = lang === 'ar' ? 'أحمد محمد محمد' : 'Ahmed Mohammed Mohammed';
        }

        localStorage.setItem('amm-lang', lang);
    }

    // Apply initial language
    applyLanguage(currentLang);

    // Toggle on click
    langToggle.addEventListener('click', () => {
        const newLang = currentLang === 'ar' ? 'en' : 'ar';
        applyLanguage(newLang);

        // Re-trigger typing effect for hero title
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const span = heroTitle.querySelector('span');
            if (span) {
                const text = span.textContent;
                span.textContent = '';
                let i = 0;
                const typeTimer = setInterval(() => {
                    if (i < text.length) {
                        span.textContent += text[i];
                        i++;
                    } else {
                        clearInterval(typeTimer);
                    }
                }, 40);
            }
        }
    });

    // ==============================
    // Profile Photo - Click to Upload
    // ==============================
    const profilePhoto = document.getElementById('profilePhoto');
    const imagePlaceholder = document.getElementById('imagePlaceholder');
    const photoArea = document.getElementById('photoArea');
    const photoInput = document.getElementById('photoInput');

    // Restore saved photo from localStorage
    const savedPhoto = localStorage.getItem('amm-profile-photo');
    if (savedPhoto) {
        profilePhoto.src = savedPhoto;
        profilePhoto.classList.add('loaded');
        imagePlaceholder.classList.add('hidden');
    } else {
        // Try auto-detecting a photo file in the same folder
        const photoNames = [
            'my-photo.jpg', 'my-photo.png', 'my-photo.jpeg', 'my-photo.webp',
            'photo.jpg', 'photo.png', 'profile.jpg'
        ];
        let tried = 0;
        function tryAuto(index) {
            if (index >= photoNames.length) return;
            const img = new Image();
            img.onload = function () {
                profilePhoto.src = photoNames[index];
                profilePhoto.classList.add('loaded');
                imagePlaceholder.classList.add('hidden');
            };
            img.onerror = function () { tryAuto(index + 1); };
            img.src = photoNames[index];
        }
        tryAuto(0);
    }

    // Click on photo area to open file picker
    photoArea.addEventListener('click', () => {
        // If photo already loaded, allow clicking to change it
        photoInput.click();
    });

    // Handle file selection
    photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate it's an image
        if (!file.type.startsWith('image/')) return;

        const reader = new FileReader();
        reader.onload = function (ev) {
            const dataUrl = ev.target.result;
            profilePhoto.src = dataUrl;
            profilePhoto.classList.add('loaded');
            imagePlaceholder.classList.add('hidden');

            // Save to localStorage so it persists
            try {
                localStorage.setItem('amm-profile-photo', dataUrl);
            } catch (err) {
                // If too large for localStorage, it still works in session
            }
        };
        reader.readAsDataURL(file);
    });

    // ==============================
    // Navbar Scroll Effect
    // ==============================
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (currentScroll > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }, { passive: true });

    // ==============================
    // Mobile Navigation
    // ==============================
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // ==============================
    // Active Nav Link on Scroll
    // ==============================
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${id}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // ==============================
    // Scroll Animations
    // ==============================
    function initAnimations() {
        const animatedElements = document.querySelectorAll('[data-animate]');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        entry.target.classList.add('animated');
                    }, parseInt(delay));
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px'
        });

        animatedElements.forEach(el => observer.observe(el));
    }

    // ==============================
    // Counter Animation
    // ==============================
    function animateCounters() {
        const counters = document.querySelectorAll('[data-count]');

        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.getAttribute('data-count'));
                    let current = 0;
                    const increment = target / 60;
                    const duration = 1500;
                    const stepTime = duration / 60;

                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        el.textContent = Math.floor(current);
                    }, stepTime);

                    counterObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    animateCounters();

    // ==============================
    // Skill Bars Animation
    // ==============================
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');

        const barObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const width = bar.getAttribute('data-width');
                    setTimeout(() => {
                        bar.style.width = width + '%';
                    }, 300);
                    barObserver.unobserve(bar);
                }
            });
        }, { threshold: 0.3 });

        skillBars.forEach(bar => barObserver.observe(bar));
    }

    animateSkillBars();

    // ==============================
    // Back to Top
    // ==============================
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==============================
    // Contact Form
    // ==============================
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = contactForm.querySelector('button[type="submit"]');
        const btnText = btn.querySelector('.btn-text');
        const successMsg = currentLang === 'ar' ? 'تم الإرسال بنجاح!' : 'Sent Successfully!';
        const originalHTML = btnText.innerHTML;

        btnText.innerHTML = successMsg;
        btn.style.background = 'linear-gradient(135deg, #00CEC9, #00B894)';
        btn.disabled = true;

        setTimeout(() => {
            btnText.innerHTML = originalHTML;
            btn.style.background = '';
            btn.disabled = false;
            contactForm.reset();
        }, 3000);
    });

    // ==============================
    // Smooth Scroll for Anchor Links
    // ==============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==============================
    // Parallax Effect on Hero Shapes
    // ==============================
    const shapes = document.querySelectorAll('.shape');

    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 8;
            shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    }, { passive: true });

    // ==============================
    // Typing Effect for Hero Title
    // ==============================
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const spanEl = heroTitle.querySelector('span');
        if (spanEl) {
            const text = spanEl.textContent;
            spanEl.textContent = '';
            heroTitle.style.opacity = '1';

            setTimeout(() => {
                let i = 0;
                const typeTimer = setInterval(() => {
                    if (i < text.length) {
                        spanEl.textContent += text[i];
                        i++;
                    } else {
                        clearInterval(typeTimer);
                    }
                }, 60);
            }, 800);
        }
    }

    // ==============================
    // Tilt Effect on Skill Cards
    // ==============================
    const skillCards = document.querySelectorAll('.skill-card');

    skillCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ==============================
    // Keyboard Navigation Support
    // ==============================
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        }
    });

});