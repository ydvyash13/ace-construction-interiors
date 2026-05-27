/* ace-interiors/js/main.js */

document.addEventListener("DOMContentLoaded", function () {
    // ==========================================================================
    // 1. DYNAMIC INJECTIONS (PRELOADER, CURSOR, SHUTTER, PROGRESS BAR)
    // ==========================================================================
    
    // Check if pointer is a fine device (mouse) to enable cursors
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    // A. Inject Custom Luxury Cursor Follower (if desktop)
    let cursorDot = null;
    let cursorFollower = null;
    if (!isTouchDevice) {
        cursorDot = document.createElement("div");
        cursorDot.className = "luxury-cursor";
        cursorFollower = document.createElement("div");
        cursorFollower.className = "luxury-cursor-follower";
        document.body.appendChild(cursorDot);
        document.body.appendChild(cursorFollower);
    }

    // B. Inject Progress indicator
    const progressContainer = document.createElement("div");
    progressContainer.className = "scroll-progress-container";
    const progressBar = document.createElement("div");
    progressBar.className = "scroll-progress-bar";
    progressContainer.appendChild(progressBar);
    document.body.appendChild(progressContainer);

    // C. Inject Luxury Matte preloader
    const preloaderShown = sessionStorage.getItem('ace_preload_shown');
    const preloader = document.createElement("div");
    if (preloaderShown) {
        preloader.className = "luxury-preloader luxury-preloader--hidden";
        preloader.style.display = "none";
    } else {
        preloader.className = "luxury-preloader";
    }
    preloader.innerHTML = `
        <div class="preloader-lockup">
            <svg class="preloader-svg" viewBox="0 0 160 160" width="80" height="80" xmlns="http://www.w3.org/2000/svg">
                <polygon points="80,58 50,115 110,115" fill="#ffffff" />
                <polygon points="80,18 25,115 50,115 80,58" fill="#181818" />
                <polygon points="80,18 135,18 135,115 110,115 80,58" fill="#00adc6" />
                <rect x="68" y="73" width="10" height="10" fill="#181818" />
                <rect x="82" y="73" width="10" height="10" fill="#181818" />
                <rect x="68" y="87" width="10" height="10" fill="#181818" />
                <rect x="82" y="87" width="10" height="10" fill="#181818" />
            </svg>
            <div class="preloader-text">ACE CONSTRUCTIONS</div>
            <div class="preloader-line-container">
                <div class="preloader-line-active"></div>
            </div>
        </div>
    `;
    document.body.appendChild(preloader);

    // D. Inject Page Transition shutter layer
    const shutter = document.createElement("div");
    if (preloaderShown) {
        shutter.className = "page-transition-shutter page-transition-shutter--active";
        // Trigger micro-timeout to schedule fade-in to transparent
        setTimeout(function () {
            shutter.classList.remove("page-transition-shutter--active");
        }, 100);
    } else {
        shutter.className = "page-transition-shutter";
    }
    document.body.appendChild(shutter);

    // ==========================================================================
    // 2. CURSOR INTERACTIVE MOVEMENT (BUTTERY 60FPS LERP)
    // ==========================================================================
    if (!isTouchDevice && cursorDot && cursorFollower) {
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;
        
        // Track mouse coords instantly
        window.addEventListener("mousemove", function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            cursorDot.style.left = mouseX + "px";
            cursorDot.style.top = mouseY + "px";
        });

        // Interactive states: hover and click triggers
        const addHoverTriggers = () => {
            const interactables = document.querySelectorAll("a, button, select, input, textarea, .gallery-item, .service-card, .hamburger, .social-icon");
            interactables.forEach(item => {
                item.addEventListener("mouseenter", () => document.body.classList.add("is-hovering"));
                item.addEventListener("mouseleave", () => document.body.classList.remove("is-hovering"));
            });
        };
        addHoverTriggers();
        
        // Handle clicks
        window.addEventListener("mousedown", () => document.body.classList.add("is-clicking"));
        window.addEventListener("mouseup", () => document.body.classList.remove("is-clicking"));

        // Beautiful Linear Interpolation (lerp) loop for organic momentum delay
        function updateCursorFollower() {
            // Smooth lagging effect towards mouse coords
            followerX += (mouseX - followerX) * 0.15;
            followerY += (mouseY - followerY) * 0.15;
            
            cursorFollower.style.left = followerX + "px";
            cursorFollower.style.top = followerY + "px";
            
            requestAnimationFrame(updateCursorFollower);
        }
        requestAnimationFrame(updateCursorFollower);
    }

    // ==========================================================================
    // 3. PRELOADER & PAGE LIFECYCLE
    // ==========================================================================
    // End loading animation after 1.1s or load instantly if already seen in current session
    if (preloaderShown) {
        document.body.classList.add("loaded");
    } else {
        setTimeout(function () {
            preloader.classList.add("luxury-preloader--hidden");
            document.body.classList.add("loaded");
            sessionStorage.setItem('ace_preload_shown', 'true');
        }, 1100);
    }

    // ==========================================================================
    // 4. TRANSITIONAL PAGE LINKS HIJACK
    // ==========================================================================
    const siteLinks = document.querySelectorAll("a");
    siteLinks.forEach(link => {
        // Only target internal links that are not hashes, emails, or phone numbers
        const href = link.getAttribute("href");
        if (href && 
            !href.startsWith("#") && 
            !href.startsWith("tel:") && 
            !href.startsWith("mailto:") && 
            !link.getAttribute("target") &&
            link.host === window.location.host) {
            
            link.addEventListener("click", function (e) {
                e.preventDefault();
                const destination = this.href;
                
                // Show transitional lockup
                shutter.classList.add("page-transition-shutter--active");
                
                // Delay actual routing to allow overlay flow
                setTimeout(function () {
                    window.location.href = destination;
                }, 600);
            });
        }
    });

    // ==========================================================================
    // 5. STICKY GLASS NAVBAR & SCROLL METRICS
    // ==========================================================================
    const header = document.querySelector(".header");
    const navbarOffset = 50;

    window.addEventListener("scroll", function () {
        const scrollY = window.scrollY;
        
        // A. Handle stickiness and glass blur transition
        if (header) {
            if (scrollY > navbarOffset) {
                header.classList.add("header--scrolled");
                header.style.height = "72px";
            } else {
                header.classList.remove("header--scrolled");
                header.style.height = "80px";
            }
        }

        // B. Scroll percentage calculation for progress indicator
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight > 0) {
            const scrollPercent = (scrollY / docHeight) * 100;
            progressBar.style.width = scrollPercent + "%";
        }
    });

    // Run scrolling check once initially to sustain correct styling after reload
    if (window.scrollY > navbarOffset && header) {
        header.classList.add("header--scrolled");
        header.style.height = "72px";
    }

    // ==========================================================================
    // 6. MOBILE DRAWER INTERACTION
    // ==========================================================================
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const drawerLinks = document.querySelectorAll(".drawer-link");

    if (hamburgerBtn && mobileDrawer) {
        hamburgerBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            const isOpen = mobileDrawer.classList.contains("mobile-drawer--open");
            if (isOpen) {
                closeDrawer();
            } else {
                openDrawer();
            }
        });

        // Close drawer clicking elsewhere
        document.body.addEventListener("click", function (e) {
            if (mobileDrawer.classList.contains("mobile-drawer--open") && !mobileDrawer.contains(e.target)) {
                closeDrawer();
            }
        });

        // Close drawer clicking on links
        drawerLinks.forEach(link => {
            link.addEventListener("click", function () {
                closeDrawer();
            });
        });
    }

    function openDrawer() {
        mobileDrawer.classList.add("mobile-drawer--open");
        hamburgerBtn.classList.add("hamburger--active");
        const lines = hamburgerBtn.querySelectorAll("path");
        if (lines.length === 3) {
            lines[0].style.transform = "rotate(45deg) translate(5px, 5px)";
            lines[1].style.opacity = "0";
            lines[2].style.transform = "rotate(-45deg) translate(6px, -6px)";
        }
    }

    function closeDrawer() {
        mobileDrawer.classList.remove("mobile-drawer--open");
        hamburgerBtn.classList.remove("hamburger--active");
        const lines = hamburgerBtn.querySelectorAll("path");
        if (lines.length === 3) {
            lines[0].style.transform = "none";
            lines[1].style.opacity = "1";
            lines[2].style.transform = "none";
        }
    }

    // ==========================================================================
    // 7. SMOOTH INTER-SITE SCROLLER WITH MARGIN COMPENSATIONS
    // ==========================================================================
    const softAnchors = document.querySelectorAll('a[href^="#"]');
    softAnchors.forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (targetId === "#") return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const offsetPosition = targetElement.offsetTop - 85;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // ==========================================================================
    // 8. LUXURY HOVER REVEALS & COMPONENT STAGGER
    // ==========================================================================
    // Check elements for reveal effects
    const animatedElements = document.querySelectorAll(".scroll-reveal");
    
    if (animatedElements.length > 0) {
        const observerConfig = {
            root: null,
            threshold: 0.1,
            rootMargin: "0px 0px -60px 0px"
        };

        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("scroll-reveal--visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, observerConfig);

        animatedElements.forEach(el => {
            revealObserver.observe(el);
        });
    }

    // ==========================================================================
    // 9. BUDGET COST ESTIMATOR MODULAR CALCULATIONS
    // ==========================================================================
    const bhkSelector = document.getElementById("calc-bhk");
    const packageSelector = document.getElementById("calc-package");
    const priceDisplay = document.getElementById("calc-output-display");
    const whatsappCalcBtn = document.getElementById("whatsapp-calc-btn");

    if (bhkSelector && packageSelector && priceDisplay) {
        function recalculateRoughEstimate() {
            const targetArea = parseInt(bhkSelector.value) || 1500;
            const unitRateModifier = parseInt(packageSelector.value) || 1450;
            
            const baseCost = targetArea * unitRateModifier;
            const overallMultiplier = 0.65;
            const totalEst = Math.round(baseCost * overallMultiplier);

            const formatter = new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0
            });
            
            priceDisplay.textContent = formatter.format(totalEst);
            
            if (whatsappCalcBtn) {
                const selectedBHKText = bhkSelector.options[bhkSelector.selectedIndex].text;
                const selectedPkgText = packageSelector.options[packageSelector.selectedIndex].text;
                
                const clientMsg = `Hello ACE Construction & Interiors!\nI calculated structural estimates on your website calculator:\n\n*Selected Config*: ${selectedBHKText}\n*Finishing Package*: ${selectedPkgText}\n*Estimated Value*: ~${formatter.format(totalEst)}\n\nI want to arrange a free consultation! Please contact me.`;
                
                whatsappCalcBtn.onclick = function() {
                    window.open(`https://wa.me/919716366133?text=${encodeURIComponent(clientMsg)}`, "_blank");
                };
            }
        }

        bhkSelector.addEventListener("change", recalculateRoughEstimate);
        packageSelector.addEventListener("change", recalculateRoughEstimate);
        
        recalculateRoughEstimate();
    }
});
