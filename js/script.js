/*
=====================================================
DHIRA FRANCESCO PORTFOLIO V2
Apple + Vercel + Linear Inspired

Features:
- Dark / Light Mode
- Theme Persistence
- Scroll Reveal Animation
- Navbar Shadow
- Smooth Anchor Scroll
- Image Modal Preview
- Drag Scroll Carousel
=====================================================
*/

/* =====================================
   DOM
===================================== */

const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const navbar = document.querySelector(".navbar");

/* =====================================
   THEME TOGGLE
===================================== */

function updateThemeIcon() {

    if (!themeToggle) return;

    themeToggle.textContent =
        body.classList.contains("light-mode")
            ? "☀️"
            : "🌙";

}

function loadTheme() {

    const savedTheme =
        localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {

        body.classList.add("light-mode");

    }

    updateThemeIcon();

}

function toggleTheme() {

    body.classList.toggle("light-mode");

    const currentTheme =
        body.classList.contains("light-mode")
            ? "light"
            : "dark";

    localStorage.setItem(
        "portfolio-theme",
        currentTheme
    );

    updateThemeIcon();

}

if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        toggleTheme
    );

}

loadTheme();

/* =====================================
   NAVBAR SHADOW
===================================== */

function handleNavbarScroll() {

    if (!navbar) return;

    if (window.scrollY > 20) {

        navbar.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.15)";

    } else {

        navbar.style.boxShadow =
            "none";

    }

}

window.addEventListener(
    "scroll",
    handleNavbarScroll
);

/* =====================================
   SCROLL REVEAL
===================================== */

const revealElements = document.querySelectorAll(`
    .section-heading,
    .case-study-card,
    .value-card,
    .secondary-project-card,
    .experience-card,
    .skill-box,
    .contact-v2-card,
    .challenge-item,
    .business-card,
    .design-card,
    .showcase-slide,
    .takeaway-card,
    .summary-card
`);

revealElements.forEach(el => {

    el.classList.add("reveal");

});

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add(
                    "active"
                );

            }

        });

    },

    {
        threshold: 0.12
    }

);

revealElements.forEach(el => {

    observer.observe(el);

});

/* =====================================
   SMOOTH SCROLL
===================================== */

document
    .querySelectorAll('a[href^="#"]')
    .forEach(anchor => {

        anchor.addEventListener(
            "click",
            function (e) {

                const targetId =
                    this.getAttribute("href");

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }

                const target =
                    document.querySelector(targetId);

                if (!target) return;

                e.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth",
                    block: "start"

                });

            }
        );

    });

/* =====================================
   IMAGE MODAL PREVIEW
===================================== */

function createImageModal() {

    const modal =
        document.createElement("div");

    modal.className =
        "image-modal";

    modal.innerHTML = `
        <div class="image-modal-close">
            ✕
        </div>
        <img src="" alt="Preview">
    `;

    document.body.appendChild(modal);

    return modal;

}

const imageModal =
    createImageModal();

const modalImage =
    imageModal.querySelector("img");

const modalClose =
    imageModal.querySelector(
        ".image-modal-close"
    );

function openModal(src) {

    modalImage.src = src;

    imageModal.classList.add(
        "active"
    );

    document.body.style.overflow =
        "hidden";

}

function closeModal() {

    imageModal.classList.remove(
        "active"
    );

    document.body.style.overflow =
        "";

}

modalClose.addEventListener(
    "click",
    closeModal
);

imageModal.addEventListener(
    "click",
    (e) => {

        if (e.target === imageModal) {

            closeModal();

        }

    }
);

document.addEventListener(
    "keydown",
    (e) => {

        if (
            e.key === "Escape" &&
            imageModal.classList.contains(
                "active"
            )
        ) {

            closeModal();

        }

    }
);

/* =====================================
   CLICKABLE DESIGN IMAGES
===================================== */

document
    .querySelectorAll(
        ".design-card img"
    )
    .forEach(img => {

        img.addEventListener(
            "click",
            () => {

                openModal(img.src);

            }
        );

    });

/* =====================================
   CLICKABLE SHOWCASE IMAGES
===================================== */

document
    .querySelectorAll(
        ".showcase-slide img"
    )
    .forEach(img => {

        img.addEventListener(
            "click",
            () => {

                openModal(img.src);

            }
        );

    });

/* =====================================
   DRAG SCROLL CAROUSEL
===================================== */

const carousels =
    document.querySelectorAll(
        ".showcase-carousel"
    );

carousels.forEach(carousel => {

    let isDown = false;

    let startX;

    let scrollLeft;

    carousel.addEventListener(
        "mousedown",
        (e) => {

            isDown = true;

            carousel.classList.add(
                "dragging"
            );

            startX =
                e.pageX -
                carousel.offsetLeft;

            scrollLeft =
                carousel.scrollLeft;

        }
    );

    carousel.addEventListener(
        "mouseleave",
        () => {

            isDown = false;

            carousel.classList.remove(
                "dragging"
            );

        }
    );

    carousel.addEventListener(
        "mouseup",
        () => {

            isDown = false;

            carousel.classList.remove(
                "dragging"
            );

        }
    );

    carousel.addEventListener(
        "mousemove",
        (e) => {

            if (!isDown) return;

            e.preventDefault();

            const x =
                e.pageX -
                carousel.offsetLeft;

            const walk =
                (x - startX) * 1.5;

            carousel.scrollLeft =
                scrollLeft - walk;

        }
    );

});

/* =====================================
   TOUCH SUPPORT
===================================== */

carousels.forEach(carousel => {

    let startX = 0;
    let scrollStart = 0;

    carousel.addEventListener(
        "touchstart",
        (e) => {

            startX =
                e.touches[0].pageX;

            scrollStart =
                carousel.scrollLeft;

        },
        { passive: true }
    );

    carousel.addEventListener(
        "touchmove",
        (e) => {

            const currentX =
                e.touches[0].pageX;

            const walk =
                (currentX - startX) * 1.2;

            carousel.scrollLeft =
                scrollStart - walk;

        },
        { passive: true }
    );

});

/* =====================================
   AUTO SET CURRENT YEAR
===================================== */

const year =
    document.getElementById(
        "year"
    );

if (year) {

    year.textContent =
        new Date().getFullYear();

}

/* =====================================
   PAGE LOADED
===================================== */

window.addEventListener(
    "load",
    () => {

        body.classList.add(
            "loaded"
        );

    }
);

/* =====================================
   PREVENT IMAGE DRAG
===================================== */

document
    .querySelectorAll("img")
    .forEach(img => {

        img.setAttribute(
            "draggable",
            "false"
        );

    });

/* =====================================
   CONSOLE SIGNATURE
===================================== */

console.log(`
====================================

Dhira Francesco Portfolio V2

Information Systems Graduate
Universitas Tarumanagara
GPA 3.98

Apple + Vercel + Linear

====================================
`);