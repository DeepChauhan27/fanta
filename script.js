const lenis = new Lenis();

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

gsap.registerPlugin(ScrollTrigger);

let mm = gsap.matchMedia();

// ==========================================================================
// 1. HORIZONTAL / LANDSCAPE (Desktops, Laptops & Landscape Phones/Tablets)
// ==========================================================================
mm.add("(min-width: 768px), (orientation: landscape)", (context) => {
    // Check if device is small landscape (phones turned sideways)
    let isSmallLandscape = window.innerHeight <= 520 && window.innerWidth > window.innerHeight;

    let t1 = gsap.timeline({
        scrollTrigger: {
            trigger: ".two",
            start: "0% 95%",
            end: "50% 100%",
            scrub: 1,
        }
    });

    t1.to(".fanta", {
        top: isSmallLandscape ? "118%" : "125%",
        left: isSmallLandscape ? "6%" : "4%",
        width: isSmallLandscape ? "24vw" : "36vw",
    }, "orange");

    t1.to(".slice-o", {
        top: isSmallLandscape ? "145%" : "165%",
        left: isSmallLandscape ? "22%" : "26%",
        width: isSmallLandscape ? "12vw" : "16vw",
    }, "orange");

    t1.to(".leaf1", {
        top: isSmallLandscape ? "105%" : "110%",
        left: "67%",
        rotate: 10,
    }, "orange");

    t1.to(".leaf2", {
        top: isSmallLandscape ? "105%" : "110%",
        left: "1%",
        rotate: -40,
    }, "orange");

    t1.to(".orange", {
        top: isSmallLandscape ? "140%" : "158%",
        left: isSmallLandscape ? "70%" : "74%",
        width: isSmallLandscape ? "12vw" : "18vw",
    }, "orange");


    let t2 = gsap.timeline({
        scrollTrigger: {
            trigger: ".three",
            start: "0% 95%",
            end: "50% 50%",
            scrub: 1,
        }
    });

    t2.from(".apple", {
        x: "-100%",
        y: "50%",
    }, "orange");

    t2.from(".a-can", {
        x: "-100%",
        y: "50%",
    }, "orange");

    t2.from(".sprite", {
        x: "100%",
        y: "50%",
    }, "orange");

    t2.from(".lemon", {
        x: "100%",
        y: "50%",
    }, "orange");

    t2.to(".fanta", {
        top: isSmallLandscape ? "210%" : "219%",
        left: isSmallLandscape ? "36%" : "35%",
        width: isSmallLandscape ? "22vw" : "30vw",
    }, "orange");

    t2.to(".slice-o", {
        top: isSmallLandscape ? "208%" : "221%",
        left: isSmallLandscape ? "40%" : "39%",
        width: isSmallLandscape ? "16vw" : "22vw",
    }, "orange");
});

// ==========================================================================
// 2. VERTICAL PORTRAIT (Smartphones in Portrait: max-width: 767px)
// ==========================================================================
mm.add("(max-width: 767px) and (orientation: portrait)", () => {
    const blobRect = document.querySelector(".blob").getBoundingClientRect();
    const firstPageRect = document.querySelector(".one").getBoundingClientRect();

    let t1 = gsap.timeline({
        scrollTrigger: {
            trigger: ".two",
            start: "0% 95%",
            end: "top top",
            scrub: 1,
        }
    });

    t1.to(".fanta", {
        top: blobRect.top + blobRect.height / 2 - firstPageRect.top,
        left: blobRect.left + blobRect.width / 2 - firstPageRect.left,
        width: blobRect.width,
    }, "orange");

    t1.to(".slice-o", {
        top: "130%",
        left: "10%",
        width: "40vw",
    }, "orange");

    t1.to(".leaf1", {
        top: "110%",
        left: "80%",
        rotate: 120,
    }, "orange");

    t1.to(".leaf2", {
        top: "110%",
        left: "1%",
        rotate: -40,
    }, "orange");

    t1.to(".orange", {
        top: "134%",
        left: "60%",
        width: "40vw",
    }, "orange");

    // Card 1: Apple
    let t2 = gsap.timeline({
        scrollTrigger: {
            trigger: ".card:nth-child(1)",
            start: "top 80%",
            end: "top 30%",
            scrub: 1,
        }
    });

    t2.from(".apple", {
        x: "-100%",
        y: "50%",
    }, "card1");

    t2.from(".a-can", {
        x: "-100%",
        y: "50%",
    }, "card1");

    // Card 2: Orange (Fanta)
    let t3 = gsap.timeline({
        scrollTrigger: {
            trigger: ".card:nth-child(2)",
            start: "top 80%",
            end: "top 30%",
            scrub: 1,
        }
    });

    t3.from(".respo-fanta", {
        x: "100%",
        y: "50%",
    }, "card2");

    t3.from(".respo-slice", {
        x: "100%",
        y: "50%",
    }, "card2");

    // Card 3: Sprite & Lemon
    let t4 = gsap.timeline({
        scrollTrigger: {
            trigger: ".card:nth-child(3)",
            start: "top 80%",
            end: "top 30%",
            scrub: 1,
        }
    });

    t4.from(".sprite", {
        x: "-100%",
        y: "50%",
    }, "card3");

    t4.from(".lemon", {
        x: "-100%",
        y: "50%",
    }, "card3");
});

// ==========================================================================
// 3. MOBILE MENU DROPDOWN TOGGLE
// ==========================================================================
const menuIcon = document.querySelector("nav i");
const centerNav = document.querySelector(".center-nav");
const mobileMenuQuery = window.matchMedia("(max-width: 799px)");

if (menuIcon && centerNav) {
    const setMenuOpen = (isOpen) => {
        centerNav.classList.toggle("active", isOpen);
        menuIcon.classList.toggle("fa-bars", !isOpen);
        menuIcon.classList.toggle("fa-xmark", isOpen);
    };

    menuIcon.addEventListener("click", () => {
        if (mobileMenuQuery.matches) {
            setMenuOpen(!centerNav.classList.contains("active"));
        }
    });

    mobileMenuQuery.addEventListener("change", (event) => {
        if (!event.matches) {
            setMenuOpen(false);
        }
    });

    document.querySelectorAll(".center-nav a").forEach(link => {
        link.addEventListener("click", () => {
            setMenuOpen(false);
        });
    });
}
