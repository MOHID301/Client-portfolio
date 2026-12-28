/* ==========================================
   NAVBAR
========================================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


/* ==========================================
   MOBILE MENU
========================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* ==========================================
   SCROLL REVEAL
========================================== */

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* ==========================================
   NUMBER COUNTER
========================================== */

const counters =
    document.querySelectorAll("[data-count]");

const counterObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) {
                return;
            }

            const counter = entry.target;

            const target =
                Number(counter.dataset.count);

            let current = 0;

            const duration = 1400;

            const startTime = performance.now();

            function updateCounter(currentTime) {

                const elapsed =
                    currentTime - startTime;

                const progress =
                    Math.min(elapsed / duration, 1);

                const eased =
                    1 - Math.pow(1 - progress, 3);

                current =
                    Math.floor(target * eased);

                counter.textContent = current;

                if (progress < 1) {

                    requestAnimationFrame(
                        updateCounter
                    );

                } else {

                    counter.textContent = target;

                }

            }

            requestAnimationFrame(updateCounter);

            counterObserver.unobserve(counter);

        });

    },

    {
        threshold: 0.5
    }

);


counters.forEach(counter => {

    counterObserver.observe(counter);

});


/* ==========================================
   SMOOTH ANCHOR OFFSET
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(event) {

        const targetId =
            this.getAttribute("href");

        if (
            targetId === "#" ||
            targetId.length < 2
        ) {
            return;
        }

        const target =
            document.querySelector(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();

        const navbarHeight =
            navbar.offsetHeight;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            navbarHeight;

        window.scrollTo({

            top: targetPosition,

            behavior: "smooth"

        });

    });

});


/* ==========================================
   CONTACT FORM (WEB3FORMS)
========================================== */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const submitButton = contactForm.querySelector(".submit-button");

const ACCESS_KEY = "6430aa62-755f-426f-9ca3-a7fea383ff0c";

contactForm.addEventListener("submit", async event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formMessage.textContent = "Please complete all fields.";
        return;
    }

    submitButton.disabled = true;
    formMessage.textContent = "Sending...";

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                access_key: ACCESS_KEY,
                subject: `Portfolio message from ${name}`,
                name,
                email,
                message
            })
        });

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message);
        }

        formMessage.textContent = "Message sent successfully!";
        contactForm.reset();

    } catch (error) {
        console.error(error);
        formMessage.textContent = "Message not sent. Please try again.";
    } finally {
        submitButton.disabled = false;
    }

});

/* ==========================================
   CURRENT YEAR
========================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ==========================================
   PARALLAX HERO GRID
========================================== */

const heroGrid =
    document.querySelector(".hero-grid");

window.addEventListener("scroll", () => {

    if (!heroGrid) {
        return;
    }

    const scrollPosition =
        window.scrollY;

    heroGrid.style.transform =
        `translateY(${scrollPosition * 0.08}px)`;

});


/* ==========================================
   CASE CARD MOUSE EFFECT
========================================== */

const caseCards =
    document.querySelectorAll(".case-card");

caseCards.forEach(card => {

    card.addEventListener("mousemove", event => {

        const rect =
            card.getBoundingClientRect();

        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateX =
            ((y - centerY) / centerY) * -1.5;

        const rotateY =
            ((x - centerX) / centerX) * 1.5;

        card.style.transform =
            `perspective(900px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)`;

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(900px) rotateX(0) rotateY(0)";

    });

});

/* =========================================
   MAGNETIC BUTTON EFFECT
========================================= */

const magneticButtons = document.querySelectorAll(
    ".button, .nav-button"
);

magneticButtons.forEach((button) => {

    button.addEventListener("mousemove", (e) => {

        const rect = button.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const moveX = (x - centerX) * 0.18;
        const moveY = (y - centerY) * 0.18;

        button.style.transform =
            `translate3d(${moveX}px, ${moveY}px, 0)`;

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform =
            "translate3d(0, 0, 0)";

    });

});
/* =========================================
   HERO ROTATING TYPEWRITER
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const typewriter = document.getElementById("heroTypewriter");

    if (!typewriter) return;

    const words = [
        "Amazon Account Manager",
        "Seller & Vendor Central Expert",
        "E-Commerce & Marketplace Management",
        "Amazon PPC & SEO Expert",
        "Listing Optimization",
        "Account Health & Compliance",
        "Data Analyst"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const typingSpeed = 65;
    const deletingSpeed = 35;

    const pauseAfterTyping = 1800;
    const pauseAfterDeleting = 400;

    function typeWriter() {

        const currentWord = words[wordIndex];

        /* -------------------------
           TYPING
        ------------------------- */

        if (!deleting) {

            typewriter.textContent =
                currentWord.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentWord.length) {

                deleting = true;

                setTimeout(typeWriter, pauseAfterTyping);

                return;
            }

            setTimeout(typeWriter, typingSpeed);

        }

        /* -------------------------
           DELETING
        ------------------------- */

        else {

            typewriter.textContent =
                currentWord.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                wordIndex++;

                /* Restart from first word */

                if (wordIndex >= words.length) {
                    wordIndex = 0;
                }

                setTimeout(typeWriter, pauseAfterDeleting);

                return;
            }

            setTimeout(typeWriter, deletingSpeed);
        }
    }

    /* Start */

    setTimeout(typeWriter, 800);

});
/* =========================================================
   CUSTOM CURSOR
   Dot + Smooth Ring + Hover + Click
========================================================= */

const customCursor = document.querySelector(".custom-cursor");
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

if (customCursor && cursorDot && cursorRing) {

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let ringX = mouseX;
    let ringY = mouseY;


    /* =====================================================
       MOUSE MOVEMENT
    ===================================================== */

    document.addEventListener("mousemove", (e) => {

        mouseX = e.clientX;
        mouseY = e.clientY;

        /* Small dot follows instantly */
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;

    });


    /* =====================================================
       SMOOTH OUTER RING
    ===================================================== */

    function animateCursor() {

        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;

        cursorRing.style.left = `${ringX}px`;
        cursorRing.style.top = `${ringY}px`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();


    /* =====================================================
       CLICKABLE ELEMENTS
    ===================================================== */

    const interactiveElements = document.querySelectorAll(
        "a, button, input, textarea, select, .skill-card, .company-logo"
    );
    


    /* =====================================================
       HOVER EFFECT
    ===================================================== */

    interactiveElements.forEach((element) => {

        element.addEventListener("mouseenter", () => {

            customCursor.classList.add("cursor-hover");

        });

        element.addEventListener("mouseleave", () => {

            customCursor.classList.remove("cursor-hover");

        });

    });


    /* =====================================================
       CLICK EFFECT
    ===================================================== */

    document.addEventListener("mousedown", () => {

        customCursor.classList.add("cursor-click");

    });

    document.addEventListener("mouseup", () => {

        customCursor.classList.remove("cursor-click");

    });

}