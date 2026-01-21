// Full Stack Developer Portfolio - Custom JavaScript
// Using jQuery and Vanilla JavaScript

(function($) {
    'use strict';

    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Navbar scroll effect
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('#mainNav').addClass('scrolled');
        } else {
            $('#mainNav').removeClass('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    $('.nav-link, .hero-buttons a, .scroll-down a').on('click', function(e) {
        if (this.hash !== '') {
            e.preventDefault();
            const hash = this.hash;
            
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 70
            }, 800, function() {
                // Add active class to clicked nav item
                $('.nav-link').removeClass('active');
                $('a[href="' + hash + '"]').addClass('active');
            });
        }
    });

    // Active navigation on scroll
    $(window).on('scroll', function() {
        const scrollPos = $(document).scrollTop() + 100;
        
        $('.nav-link').each(function() {
            const currLink = $(this);
            const refElement = $(currLink.attr('href'));
            
            if (refElement.length) {
                if (refElement.offset().top <= scrollPos && 
                    refElement.offset().top + refElement.height() > scrollPos) {
                    $('.nav-link').removeClass('active');
                    currLink.addClass('active');
                } else {
                    currLink.removeClass('active');
                }
            }
        });
    });

    // Close mobile menu on link click
    $('.navbar-nav .nav-link').on('click', function() {
        $('.navbar-collapse').collapse('hide');
    });

    // Scroll to top button
    const scrollTopBtn = $('#scrollTop');
    
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            scrollTopBtn.addClass('show');
        } else {
            scrollTopBtn.removeClass('show');
        }
    });

    scrollTopBtn.on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: 0
        }, 800);
    });

    // Animate skill progress bars when in viewport
    function animateSkillBars() {
        $('.skill-card').each(function() {
            const skillCard = $(this);
            const progressBar = skillCard.find('.progress-bar');
            const skillTop = skillCard.offset().top;
            const skillBottom = skillTop + skillCard.outerHeight();
            const windowTop = $(window).scrollTop();
            const windowBottom = windowTop + $(window).height();

            if (skillBottom > windowTop && skillTop < windowBottom) {
                const progress = progressBar.data('progress');
                progressBar.css('width', progress + '%');
            }
        });
    }

    // Initial check and on scroll
    animateSkillBars();
    $(window).on('scroll', animateSkillBars);

    // Typing effect for hero section (optional enhancement)
    const heroTitle = $('.hero-section h1');
    const originalText = heroTitle.text();
    
    function typeWriter(text, element, speed = 100) {
        let i = 0;
        element.text('');
        
        function type() {
            if (i < text.length) {
                element.text(element.text() + text.charAt(i));
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    // Uncomment to enable typing effect
    // setTimeout(() => typeWriter(originalText, heroTitle, 80), 500);

    // Contact form submission
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: $(this).find('input[type="text"]').first().val(),
            email: $(this).find('input[type="email"]').val(),
            subject: $(this).find('input[type="text"]').last().val(),
            message: $(this).find('textarea').val()
        };

        // Basic validation
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            showAlert('Please fill in all fields', 'warning');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showAlert('Please enter a valid email address', 'warning');
            return;
        }

        // Simulate form submission (replace with actual AJAX call)
        const submitBtn = $(this).find('button[type="submit"]');
        const originalBtnText = submitBtn.html();
        
        submitBtn.prop('disabled', true).html('<i class="fas fa-spinner fa-spin"></i> Sending...');

        // Simulate API call
        setTimeout(function() {
            submitBtn.prop('disabled', false).html(originalBtnText);
            showAlert('Message sent successfully! I\'ll get back to you soon.', 'success');
            $('#contactForm')[0].reset();
        }, 2000);

        // For actual implementation, use AJAX:
        /*
        $.ajax({
            url: 'your-backend-endpoint.php',
            method: 'POST',
            data: formData,
            success: function(response) {
                submitBtn.prop('disabled', false).html(originalBtnText);
                showAlert('Message sent successfully!', 'success');
                $('#contactForm')[0].reset();
            },
            error: function() {
                submitBtn.prop('disabled', false).html(originalBtnText);
                showAlert('Failed to send message. Please try again.', 'danger');
            }
        });
        */
    });

    // Alert function
    function showAlert(message, type) {
        const alertHtml = `
            <div class="alert alert-${type} alert-dismissible fade show position-fixed" 
                 style="top: 100px; right: 20px; z-index: 9999; min-width: 300px;" role="alert">
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
        
        $('body').append(alertHtml);
        
        setTimeout(function() {
            $('.alert').fadeOut(function() {
                $(this).remove();
            });
        }, 5000);
    }

    // Project card hover effect enhancement
    $('.project-card').hover(
        function() {
            $(this).find('.project-image img').css('transform', 'scale(1.1)');
        },
        function() {
            $(this).find('.project-image img').css('transform', 'scale(1)');
        }
    );

    // Parallax effect for hero section
    $(window).on('scroll', function() {
        const scrolled = $(this).scrollTop();
        $('.hero-overlay').css('transform', 'translateY(' + (scrolled * 0.5) + 'px)');
    });

    // Counter animation for stats (if you want to add stats section)
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            $(element).text(Math.floor(current));
        }, 16);
    }

    // Lazy loading for images (optional)
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // Initialize lazy loading if images have data-src attribute
    if (document.querySelectorAll('img[data-src]').length > 0) {
        lazyLoadImages();
    }

    // Preloader (optional - uncomment if you add a preloader)
    /*
    $(window).on('load', function() {
        $('#preloader').fadeOut('slow', function() {
            $(this).remove();
        });
    });
    */

    // Add animation to elements when they come into view
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.reveal');
        
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);

    // Initialize tooltips (Bootstrap 5)
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Initialize popovers (Bootstrap 5)
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function(popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });

    // Prevent default behavior for demo links
    $('a[href="#"]').on('click', function(e) {
        e.preventDefault();
    });

    // Universal Gallery Swiper Instance
    let universalGallerySwiper = null;

    // Function to load universal gallery
    function loadUniversalGallery(title, images) {
        console.log('Loading gallery:', title, 'with', images.length, 'images');

        // Update modal title
        $('#universalGalleryModalLabel').text(title);

        // Clear existing slides
        const wrapper = $('#universalGalleryWrapper');
        wrapper.empty();

        // Add new slides
        if (Array.isArray(images)) {
            images.forEach((imageSrc, index) => {
                const slide = `
                    <div class="swiper-slide">
                        <img src="${imageSrc}" alt="${title} - Screenshot ${index + 1}">
                    </div>
                `;
                wrapper.append(slide);
            });
            console.log('Added', images.length, 'slides to gallery');
        }

        // Destroy existing swiper instance if it exists
        if (universalGallerySwiper) {
            console.log('Destroying existing swiper instance');
            universalGallerySwiper.destroy(true, true);
            universalGallerySwiper = null;
        }

        // Initialize new swiper instance after a short delay
        setTimeout(() => {
            console.log('Initializing new Swiper instance...');

            try {
                universalGallerySwiper = new Swiper('.universal-gallery-swiper', {
                    loop: images.length > 1,
                    autoplay: images.length > 1 ? {
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: false
                    } : false,
                    navigation: {
                        nextEl: '.universal-gallery-swiper .swiper-button-next',
                        prevEl: '.universal-gallery-swiper .swiper-button-prev',
                    },
                    pagination: {
                        el: '.universal-gallery-swiper .swiper-pagination',
                        clickable: true,
                        type: 'bullets',
                    },
                    keyboard: {
                        enabled: true,
                    },
                    autoHeight: false,
                    slidesPerView: 1,
                    spaceBetween: 0,
                    effect: 'slide',
                    speed: 800,
                    observer: true,
                    observeParents: true,
                });

                console.log('✅ Swiper initialized successfully!', universalGallerySwiper);

                // Force update
                if (universalGallerySwiper) {
                    universalGallerySwiper.update();
                }
            } catch (error) {
                console.error('❌ Error initializing Swiper:', error);
            }
        }, 200);
    }

    // Test if jQuery is working
    console.log('jQuery version:', $.fn.jquery);
    console.log('Document ready!');

    // Universal Project Gallery Functionality - Using event delegation
    console.log('Setting up gallery click handlers...');

    // Wait a bit for DOM to be fully ready
    setTimeout(function() {
        const galleryLinks = $('.project-gallery-link');
        console.log('Found', galleryLinks.length, 'gallery links');

        if (galleryLinks.length === 0) {
            console.error('❌ No gallery links found! Check HTML structure.');
        } else {
            console.log('✅ Gallery links found:', galleryLinks);

            // Also attach direct click handlers as backup
            galleryLinks.each(function(index) {
                const link = $(this);
                console.log('Attaching direct handler to link', index);
                console.log('  - Link element:', link[0]);
                console.log('  - Link visible:', link.is(':visible'));
                console.log('  - Link CSS pointer-events:', link.css('pointer-events'));

                $(this).on('click', function(e) {
                    console.log('🔥 DIRECT HANDLER FIRED for link', index);
                });
            });

            // Test overlay visibility
            const overlays = $('.project-overlay');
            console.log('Found', overlays.length, 'overlays');
            overlays.each(function(index) {
                const overlay = $(this);
                console.log('Overlay', index, '- pointer-events:', overlay.css('pointer-events'));
                console.log('Overlay', index, '- z-index:', overlay.css('z-index'));
            });
        }
    }, 1000);

    $(document).on('click', '.project-gallery-link', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('🎯 Eye icon clicked!');

        // Look for data attributes on the column div (parent of project-card)
        const projectColumn = $(this).closest('[data-project-title]');
        const projectTitle = projectColumn.data('project-title');
        const projectImages = projectColumn.data('project-images');

        console.log('📌 Project Title:', projectTitle);
        console.log('📌 Project Images:', projectImages);
        console.log('📌 Project Column:', projectColumn);

        if (projectTitle && projectImages) {
            console.log('✅ Data found, opening modal...');
            // Show modal first
            const modal = $('#universalGalleryModal');
            modal.modal('show');

            // Wait for modal to be fully shown, then load gallery
            modal.one('shown.bs.modal', function() {
                console.log('📺 Modal shown, loading gallery...');
                loadUniversalGallery(projectTitle, projectImages);
            });
        } else {
            console.error('❌ Missing project data!', {
                projectTitle: projectTitle,
                projectImages: projectImages,
                projectColumn: projectColumn
            });
        }
    });

    // Clean up Swiper when modal is hidden
    $('#universalGalleryModal').on('hidden.bs.modal', function() {
        console.log('Modal hidden, cleaning up Swiper');
        if (universalGallerySwiper) {
            universalGallerySwiper.destroy(true, true);
            universalGallerySwiper = null;
        }
    });

    // Console message for developers
    console.log('%c👋 Hello Developer!', 'font-size: 20px; color: #6366f1; font-weight: bold;');
    console.log('%cInterested in the code? Check out my GitHub!', 'font-size: 14px; color: #64748b;');
    console.log('%cBuilt with ❤️ using HTML, CSS, Bootstrap, JavaScript & jQuery', 'font-size: 12px; color: #8b5cf6;');

})(jQuery);

// Vanilla JavaScript for additional functionality
document.addEventListener('DOMContentLoaded', function() {
    
    // Add current year to footer
    const currentYear = new Date().getFullYear();
    const footerText = document.querySelector('.footer p');
    if (footerText) {
        footerText.innerHTML = footerText.innerHTML.replace('2024', currentYear);
    }

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Press 'Escape' to close mobile menu
        if (e.key === 'Escape') {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                bootstrap.Collapse.getInstance(navbarCollapse).hide();
            }
        }
    });

    // Add smooth reveal animation class
    const style = document.createElement('style');
    style.textContent = `
        .reveal {
            opacity: 0;
            transform: translateY(50px);
            transition: all 0.6s ease;
        }
        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
});

