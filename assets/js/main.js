// Arsenal Scaffold - Main JavaScript
(function() {
    'use strict';

    // DOM Elements
    const header = document.getElementById('arsenalscaffold-header');
    const searchTrigger = document.getElementById('arsenalscaffold-search-trigger');
    const searchOverlay = document.getElementById('arsenalscaffold-search-overlay');
    const searchClose = document.getElementById('arsenalscaffold-search-close');
    const searchInput = document.querySelector('.arsenalscaffold-search-input');
    const searchTags = document.querySelectorAll('.arsenalscaffold-search-tag');
    const mobileTrigger = document.getElementById('arsenalscaffold-mobile-trigger');
    const mobileMenu = document.getElementById('arsenalscaffold-mobile-menu');
    const mobileOverlay = document.getElementById('arsenalscaffold-mobile-overlay');
    const mobileClose = document.getElementById('arsenalscaffold-mobile-close');
    const mobileNavItems = document.querySelectorAll('.arsenalscaffold-mobile-nav-item.has-submenu');
    const hero = document.getElementById('arsenalscaffold-hero');
    const counters = document.querySelectorAll('.arsenalscaffold-counter');

    // Scroll Handler - Sticky Header
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 50) {
            header.classList.add('arsenalscaffold-scrolled');
        } else {
            header.classList.remove('arsenalscaffold-scrolled');
        }
    });

    // Search Overlay
    if (searchTrigger) {
        searchTrigger.addEventListener('click', function() {
            searchOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
            setTimeout(() => searchInput.focus(), 300);
        });
    }

    if (searchClose) {
        searchClose.addEventListener('click', closeSearch);
    }

    if (searchOverlay) {
        searchOverlay.addEventListener('click', function(e) {
            if (e.target === searchOverlay) closeSearch();
        });
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && searchOverlay && searchOverlay.classList.contains('active')) {
            closeSearch();
        }
    });

    function closeSearch() {
        searchOverlay.classList.remove('active');
        document.body.style.overflow = '';
        if (searchInput) searchInput.value = '';
    }

    // Search Tags Click
    searchTags.forEach(tag => {
        tag.addEventListener('click', function() {
            if (searchInput) {
                searchInput.value = this.textContent;
                searchInput.focus();
            }
        });
    });

    // Mobile Menu
    if (mobileTrigger) {
        mobileTrigger.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            mobileOverlay.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);

    function closeMobileMenu() {
        if (mobileTrigger) mobileTrigger.classList.remove('active');
        if (mobileMenu) mobileMenu.classList.remove('active');
        if (mobileOverlay) mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Mobile Submenu Toggle
    mobileNavItems.forEach(item => {
        const link = item.querySelector('.arsenalscaffold-mobile-nav-link');
        if (link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                mobileNavItems.forEach(otherItem => {
                    if (otherItem !== item) otherItem.classList.remove('active');
                });
                item.classList.toggle('active');
            });
        }
    });

    // Mega Menu Category Hover Effect
    const megaCategories = document.querySelectorAll('.arsenalscaffold-mega-category');
    megaCategories.forEach(category => {
        category.addEventListener('mouseenter', function() {
            megaCategories.forEach(cat => cat.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Counter Animation
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        updateCounter();
    };

    // Intersection Observer for Counter Animation
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    // Scroll Indicator Click
    const scrollIndicator = document.querySelector('.arsenalscaffold-scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
        });
    }

    // Video Play Button
    const playBtn = document.querySelector('.arsenalscaffold-play-btn');
    if (playBtn) {
        playBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Open video modal');
        });
    }

    // Video Loading Optimization
    const video = document.querySelector('.arsenalscaffold-hero-video');
    if (video) {
        video.addEventListener('loadeddata', () => {
            video.play().catch(() => console.log('Autoplay prevented'));
        });

        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            });
        }, { threshold: 0.25 });

        videoObserver.observe(video);
    }

    // Window resize handler
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            if (window.innerWidth > 1024) closeMobileMenu();
        }, 250);
    });

})();
