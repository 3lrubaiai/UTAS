/* ============================================
   UTAS Sohar - Video Production Proposal
   Main JavaScript · Animations & Interactivity
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. SCROLL REVEAL ANIMATION
    // ==========================================
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, parseInt(delay));
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });


    // ==========================================
    // 2. HERO PARTICLES
    // ==========================================
    const particleContainer = document.getElementById('particles');

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 4 + 1;
        const xPos = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 10;

        // Alternate between gold and blue particles
        const isGold = Math.random() > 0.5;
        const color = isGold
            ? `rgba(201, 168, 76, ${Math.random() * 0.4 + 0.1})`
            : `rgba(100, 160, 220, ${Math.random() * 0.3 + 0.05})`;

        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            left: ${xPos}%;
            bottom: -20px;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
            box-shadow: 0 0 ${size * 2}px ${color};
        `;

        particleContainer.appendChild(particle);

        // Remove particle after animation
        setTimeout(() => {
            particle.remove();
        }, (duration + delay) * 1000);
    }

    // Create initial batch
    for (let i = 0; i < 20; i++) {
        setTimeout(() => createParticle(), i * 300);
    }

    // Keep creating particles
    setInterval(createParticle, 800);


    // ==========================================
    // 3. BACK TO TOP BUTTON
    // ==========================================
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // ==========================================
    // 4. ANIMATED COUNTER (for pricing numbers)
    // ==========================================
    function animateCounter(element, target, duration = 1500) {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                start = target;
                clearInterval(timer);
            }
            element.textContent = Math.round(start);
        }, 16);
    }

    // Observe pricing numbers
    const priceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';
                const target = parseInt(entry.target.textContent);
                if (!isNaN(target)) {
                    animateCounter(entry.target, target, 1500);
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.price-num, .schedule-days').forEach(el => {
        priceObserver.observe(el);
    });


    // ==========================================
    // 5. AXIS CARD HOVER GLOW EFFECT
    // ==========================================
    document.querySelectorAll('.axis-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });


    // ==========================================
    // 6. SMOOTH SECTION ENTRANCE FOR HERO
    // ==========================================
    // Trigger hero animations immediately
    setTimeout(() => {
        document.querySelectorAll('.hero-section .reveal').forEach((el, i) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, i * 150);
        });
    }, 100);


    // ==========================================
    // 7. TIMELINE PROGRESS INDICATOR
    // ==========================================
    const timelineWrapper = document.querySelector('.timeline-wrapper');

    if (timelineWrapper) {
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animate dots sequentially
                    const dots = timelineWrapper.querySelectorAll('.tl-dot');
                    dots.forEach((dot, i) => {
                        setTimeout(() => {
                            dot.style.transform = 'scale(1.3)';
                            setTimeout(() => {
                                dot.style.transform = 'scale(1)';
                            }, 200);
                        }, i * 300);
                    });
                }
            });
        }, { threshold: 0.3 });

        timelineObserver.observe(timelineWrapper);
    }


    // ==========================================
    // 8. TEAM CARD TILT EFFECT (subtle)
    // ==========================================
    document.querySelectorAll('.team-card-inner').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const rotateX = (y - 0.5) * 6;
            const rotateY = (0.5 - x) * 6;
            card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });


    // ==========================================
    // 9. PRICING TABLE ROW HIGHLIGHT
    // ==========================================
    const pricingRows = document.querySelectorAll('.pricing-row:not(.pricing-header-row):not(.total-row)');
    pricingRows.forEach(row => {
        row.addEventListener('mouseenter', () => {
            row.style.paddingRight = '36px';
        });
        row.addEventListener('mouseleave', () => {
            row.style.paddingRight = '';
        });
    });


    // ==========================================
    // 10. SCROLL PROGRESS BAR
    // ==========================================
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        width: 0%;
        background: linear-gradient(90deg, #c9a84c, #f0d780, #c9a84c);
        z-index: 9999;
        transition: width 0.1s linear;
        box-shadow: 0 0 8px rgba(201, 168, 76, 0.6);
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${Math.min(progress, 100)}%`;
    });


    // ==========================================
    // 11. OVERVIEW CARD STAGGER
    // ==========================================
    const overviewCards = document.querySelectorAll('.overview-card');
    const overviewObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = entry.target.querySelectorAll ? [] : [];
            }
        });
    });


    // ==========================================
    // 12. LOGO RING INTERACTION
    // ==========================================
    const logoRing = document.querySelector('.logo-ring');
    if (logoRing) {
        logoRing.addEventListener('mouseenter', () => {
            logoRing.style.boxShadow = '0 0 60px rgba(201, 168, 76, 0.4), inset 0 0 30px rgba(201, 168, 76, 0.1)';
        });
        logoRing.addEventListener('mouseleave', () => {
            logoRing.style.boxShadow = '0 0 40px rgba(201, 168, 76, 0.15), inset 0 0 20px rgba(201, 168, 76, 0.05)';
        });
    }


    // ==========================================
    // 13. ACTIVE SECTION HIGHLIGHT
    // ==========================================
    const sections = document.querySelectorAll('.section');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Could add active navigation state here
            }
        });
    }, { threshold: 0.3 });

    sections.forEach(section => sectionObserver.observe(section));


    // ==========================================
    // 14. TOUCH EVENTS FOR MOBILE
    // ==========================================
    let touchStartY = 0;
    document.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    });


    // ==========================================
    // 15. NOTICE BOX ENTRANCE ANIMATION
    // ==========================================
    const noticeBox = document.querySelector('.notice-box');
    if (noticeBox) {
        const noticeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    noticeBox.style.animation = 'none';
                    noticeBox.style.borderRightColor = 'transparent';
                    setTimeout(() => {
                        noticeBox.style.transition = 'border-right-color 0.8s ease, box-shadow 0.5s ease';
                        noticeBox.style.borderRightColor = '#c9a84c';
                        noticeBox.style.boxShadow = '0 0 30px rgba(201, 168, 76, 0.1)';
                    }, 300);
                }
            });
        }, { threshold: 0.5 });

        noticeObserver.observe(noticeBox);
    }


    // ==========================================
    // 16. GOLD SHIMMER EFFECT ON TOTAL PRICE
    // ==========================================
    const totalPriceNum = document.querySelector('.total-price-num');
    if (totalPriceNum) {
        const shimmerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    totalPriceNum.style.filter = 'drop-shadow(0 0 20px rgba(201, 168, 76, 0.8))';
                    setTimeout(() => {
                        totalPriceNum.style.filter = 'drop-shadow(0 0 10px rgba(201, 168, 76, 0.4))';
                    }, 800);
                }
            });
        }, { threshold: 1 });

        shimmerObserver.observe(totalPriceNum);
    }


    // ==========================================
    // 17. CONTACT COPY ON CLICK
    // ==========================================
    function addCopyFeedback(element, text) {
        element.addEventListener('click', async (e) => {
            // Only for non-link elements that shouldn't navigate
        });
    }


    // ==========================================
    // LOG
    // ==========================================
    console.log('%c🎬 UTAS Sohar · Video Production Proposal', 
        'color: #c9a84c; font-size: 16px; font-weight: bold; padding: 8px;');
    console.log('%c✨ Designed by Abdullah Al-Rubaiei', 
        'color: #9aadcc; font-size: 12px; padding: 4px;');

});


// ==========================================
// UTILITY: Throttle function
// ==========================================
function throttle(fn, delay) {
    let lastTime = 0;
    return function(...args) {
        const now = Date.now();
        if (now - lastTime >= delay) {
            lastTime = now;
            fn.apply(this, args);
        }
    };
}

// Throttled scroll handler
window.addEventListener('scroll', throttle(() => {
    // Additional scroll-based effects can go here
}, 50));
