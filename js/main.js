document.addEventListener('DOMContentLoaded', function() {
    // Hinweise mit data-hide-after="JJJJ-MM-TT" ab dem Folgetag (00:00 Uhr) ausblenden.
    // Für einen neuen Urlaub reicht es, Text und Datum im HTML anzupassen.
    document.querySelectorAll('[data-hide-after]').forEach(function(el) {
        const parts = el.getAttribute('data-hide-after').split('-').map(Number);
        if (parts.length !== 3 || parts.some(isNaN)) return;
        const cutoffDate = new Date(parts[0], parts[1] - 1, parts[2] + 1);
        if (new Date() >= cutoffDate) {
            el.style.display = 'none';
        }
    });

    // Karte erst nach Klick laden (keine Verbindung zu OpenStreetMap ohne Zustimmung)
    document.querySelectorAll('.map-consent').forEach(function(placeholder) {
        const button = placeholder.querySelector('.map-consent-button');
        if (!button) return;
        button.addEventListener('click', function() {
            const iframe = document.createElement('iframe');
            iframe.src = placeholder.getAttribute('data-map-src');
            iframe.title = 'Standort der Praxis';
            iframe.className = 'map-frame';
            iframe.setAttribute('allowfullscreen', '');
            placeholder.replaceWith(iframe);
        });
    });

    // Jahr im Copyright aktuell halten
    document.querySelectorAll('.current-year').forEach(function(el) {
        el.textContent = new Date().getFullYear();
    });

    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const footerLinks = document.querySelectorAll('.footer-links a');
    const header = document.querySelector('.header');
    
    // Function to get hash from href (handles both #section and index.html#section)
    function getHashFromHref(href) {
        if (href.includes('#')) {
            return href.substring(href.indexOf('#'));
        }
        return null;
    }
    
    // Function to update active states based on current section
    function updateActiveStates() {
        const currentScroll = window.pageYOffset || window.scrollY;
        const sections = document.querySelectorAll('section[id]');
        const headerHeight = header ? header.offsetHeight : 0;
        const offset = 150; // Offset for when to consider a section active
        
        // Find the section we're currently viewing based on scroll position
        let activeSectionId = 'home'; // Default to home
        
        // Check if we're at the very top
        if (currentScroll < 100) {
            activeSectionId = 'home';
        } else {
            // Check each section from bottom to top to find which one we're in
            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                const sectionTop = section.offsetTop - headerHeight;
                const sectionId = section.getAttribute('id');
                
                // If we've scrolled past the section's start (with offset)
                if (currentScroll >= sectionTop - offset) {
                    activeSectionId = sectionId;
                    break;
                }
            }
        }
        
        // Update nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
            const linkHash = getHashFromHref(link.getAttribute('href'));
            if (linkHash === `#${activeSectionId}`) {
                link.classList.add('active');
            }
        });
        
        // Update footer links
        footerLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            const linkHash = getHashFromHref(href);
            
            // Handle both same-page anchors and cross-page anchors
            if (linkHash && linkHash === `#${activeSectionId}`) {
                link.classList.add('active');
            } else if (!linkHash && href === 'index.html' && activeSectionId === 'home') {
                link.classList.add('active');
            } else if (href.includes('#')) {
                const hrefHash = href.substring(href.indexOf('#'));
                if (hrefHash === `#${activeSectionId}`) {
                    link.classList.add('active');
                }
            }
        });
    }
    
    // Handle navigation clicks
    function handleNavClick(e, links) {
        const href = this.getAttribute('href');
        const hash = getHashFromHref(href);
        
        if (hash) {
            e.preventDefault();
            const targetId = hash.substring(1);
            
            // Check if we're on the same page or need to navigate
            if (href.includes('index.html')) {
                // Navigate to index.html with hash
                window.location.href = href;
            } else {
                // Same page navigation
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update URL hash
                    window.location.hash = hash;
                    
                    if (navMenu) {
                        navMenu.classList.remove('active');
                    }
                    if (mobileToggle) {
                        mobileToggle.classList.remove('active');
                        mobileToggle.setAttribute('aria-expanded', 'false');
                        mobileToggle.setAttribute('aria-label', 'Menü öffnen');
                    }
                }
            }
        }
    }
    
    // Mobile toggle
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            const isOpen = navMenu.classList.toggle('active');
            this.classList.toggle('active', isOpen);
            this.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            this.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
        });
    }
    
    // Nav links click handlers
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            handleNavClick.call(this, e, navLinks);
        });
    });
    
    // Footer links click handlers
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            handleNavClick.call(this, e, footerLinks);
        });
    });
    
    // Update active states on scroll (throttled for performance)
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(updateActiveStates, 10);
    }, { passive: true });
    
    // Update active states on hash change
    window.addEventListener('hashchange', function() {
        setTimeout(updateActiveStates, 100);
    });
    
    // Initial active state update
    setTimeout(updateActiveStates, 100);
    
    // Animation observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const animateElements = document.querySelectorAll('.service-card, .info-card, .timeline-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});