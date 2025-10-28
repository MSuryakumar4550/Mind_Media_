document.addEventListener("DOMContentLoaded", function() {

    // --- 1. Particles.js Initialization ---
    particlesJS("particles-js", {
        "particles": {
            "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#efbb54" }, // Using updated color
            "shape": { "type": "circle" },
            "opacity": { "value": 0.5, "random": false },
            "size": { "value": 3, "random": true },
            "line_linked": { "enable": true, "distance": 150, "color": "#efbb54", "opacity": 0.4, "width": 1 }, // Using updated color
            "move": { "enable": true, "speed": 2, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false }
        },
        "interactivity": {
            "detect_on": "window",
            "events": { "onhover": { "enable": true, "mode": "repulse" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
            "modes": { "repulse": { "distance": 150, "duration": 0.4 }, "push": { "particles_nb": 4 } }
        },
        "retina_detect": true
    });


    // --- 2. Sticky Navigation Bar ---
    const navbar = document.getElementById("navbar");
    const stickyOffset = 50; // Trigger slightly earlier

    function stickyNav() {
        if (window.pageYOffset > stickyOffset) {
            navbar.classList.add("sticky");
        } else {
            navbar.classList.remove("sticky");
        }
    }


    // --- 3. Active Link Highlighting on Scroll ---
    const sections = document.querySelectorAll("main section[id]"); // Target sections within main that have an ID
    const navLinks = document.querySelectorAll("#main-nav a");

    function updateActiveLink() {
        let currentSectionId = "";
        const navHeight = navbar.offsetHeight; // Get current navbar height
        const scrollPosition = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 1; // Adjusted offset
            const sectionBottom = sectionTop + section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                currentSectionId = section.getAttribute("id");
            }
        });

         // Handle edge case: scrolled to the very bottom
        if (window.innerHeight + scrollPosition >= document.body.offsetHeight - 2) { // Small buffer for precision
             currentSectionId = sections[sections.length - 1].getAttribute("id");
        }
         // Handle edge case: scrolled to the very top (or above first section)
         else if (scrollPosition < sections[0].offsetTop - navHeight) {
             currentSectionId = sections[0].getAttribute("id");
         }


        navLinks.forEach(link => {
            link.classList.remove("active");
            const linkHref = link.getAttribute("href");
            if (linkHref === "#" + currentSectionId) {
                link.classList.add("active");
            }
        });
    }


    // --- 4. Letter Assembly Effect ---
    const animateElement = document.querySelector('.scramble-text');
    if (animateElement) {
        const phrases = ['Captivate', 'Inspire', 'Connect', 'Deliver'];
        const exitAnimationTime = 300;
        const entryAnimationTime = 40;
        let counter = 0;
        let isAnimating = false; // Flag to prevent overlaps

        function setupInitialWord() {
            const initialWord = animateElement.textContent.trim();
            animateElement.innerHTML = '';
            const letters = initialWord.split('');

            letters.forEach((char, i) => {
                const letterSpan = document.createElement('span');
                letterSpan.className = 'letter';
                letterSpan.innerHTML = (char === ' ') ? '&nbsp;' : char;
                letterSpan.style.animationDelay = (i * entryAnimationTime) + 'ms';
                animateElement.appendChild(letterSpan);
            });

            counter = phrases.indexOf(initialWord);
            if (counter === -1) counter = 0;
            counter = (counter + 1) % phrases.length;
        }


        function setLetterAssemblyText(newWord) {
            return new Promise((resolve) => {
                isAnimating = true; // Set flag
                const oldLetters = animateElement.querySelectorAll('.letter');

                if (oldLetters.length === 0) {
                    isAnimating = false;
                    resolve();
                    return;
                }

                oldLetters.forEach((letter, i) => {
                    letter.style.animationDelay = (i * 25) + 'ms';
                    letter.classList.add('letter-out');
                });

                const totalExitTime = exitAnimationTime + (oldLetters.length * 25);

                setTimeout(() => {
                    animateElement.innerHTML = '';
                    const letters = newWord.split('');

                    letters.forEach((char, i) => {
                        const letterSpan = document.createElement('span');
                        letterSpan.className = 'letter';
                        letterSpan.innerHTML = (char === ' ') ? '&nbsp;' : char;
                        letterSpan.style.animationDelay = (i * entryAnimationTime) + 'ms';
                        animateElement.appendChild(letterSpan);
                    });

                     // Allow time for entry animation to roughly complete before resolving
                    const totalEntryTime = letters.length * entryAnimationTime + 400; // 400ms buffer
                    setTimeout(() => {
                         isAnimating = false; // Clear flag
                         resolve();
                    }, totalEntryTime);

                }, totalExitTime);
            });
        }

        const nextPhrase = () => {
             if (isAnimating) return; // Skip if already animating

            setLetterAssemblyText(phrases[counter]).then(() => {
                setTimeout(nextPhrase, 2000); // Schedule next animation
            });
            counter = (counter + 1) % phrases.length;
        };

        setupInitialWord();
        setTimeout(nextPhrase, 2000);
    }


    // --- 5. Fade-in on Scroll Animation ---
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                 // Optional: Keep observing if you want animations to repeat on scroll up/down
                // observer.unobserve(entry.target);
            } else {
                 // Optional: Remove class if you want animation to repeat
                 // entry.target.classList.remove('is-visible');
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.1
    });

    fadeElements.forEach(el => {
        observer.observe(el);
    });


    // --- 6. Number Counter Animation ---
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateCounter(el) {
        const target = +el.getAttribute('data-target');
        const suffix = el.getAttribute('data-suffix') || '';

        const duration = 2000;
        const stepTime = 20;
        const steps = duration / stepTime;
        let increment = target / steps;
        if (target > steps && increment < 1) increment = 1;
        if (increment === 0 && target > 0) increment = 0.1;

        let current = 0;
        el.dataset.animated = "true"; // Mark as animated immediately

        const timer = setInterval(() => {
            current += increment;
            let displayValue = Math.ceil(current); // Use ceil to ensure it reaches target

            if (current >= target) {
                displayValue = target; // Ensure it ends exactly on target
                clearInterval(timer);
            }
            el.innerText = displayValue + suffix;

        }, stepTime);
    }

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                animateCounter(entry.target);
                // Keep observing even after animating once, in case it scrolls out/in
                 observer.unobserve(entry.target); // Keep this if you only want it once
            }
        });
    }, {
        threshold: 0.5
    });

    statNumbers.forEach(number => {
        counterObserver.observe(number);
    });


    // --- 7. Hamburger Menu Toggle ---
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mainNav = document.getElementById('main-nav');
    const navMenuLinks = document.querySelectorAll('#main-nav a'); // Links inside the mobile menu

    if (hamburgerBtn && mainNav) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            mainNav.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navMenuLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (mainNav.classList.contains('active')) {
                    hamburgerBtn.classList.remove('active');
                    mainNav.classList.remove('active');
                }
            });
        });
    }


    // --- Event Listeners ---
    window.addEventListener('scroll', function() {
        stickyNav();
        updateActiveLink();
    });

    // Run functions on page load
    stickyNav();
    updateActiveLink(); // Call once on load

}); // End of DOMContentLoaded