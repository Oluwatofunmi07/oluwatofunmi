// ==========================
// Preloader + Fade-in
// ==========================
window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    if (preloader) {
        preloader.classList.add("hide");
    }
    document.body.classList.add("loaded");
    revealOnScroll();
});

// ==========================
// Theme Toggle
// ==========================
const themeToggle = document.querySelector(".theme-toggle");
const body = document.body;

// Improved: Respect system preference if no saved theme
if (localStorage.getItem("theme") === "dark" || 
    (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    body.classList.add("dark");
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark");
        const isDark = body.classList.contains("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });
}

// ==========================
// Mobile Menu
// ==========================
const menuIcon = document.querySelector(".menu-icon");
const navbar = document.querySelector(".navbar");

if (menuIcon && navbar) {
    menuIcon.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });

    // Close menu when clicking a link
    navbar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("active");
        });
    });
}

// ==========================
// Scroll Progress Bar
// ==========================
const scrollProgress = document.getElementById("scroll-progress");
window.addEventListener("scroll", () => {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + "%";
});

// ==========================
// Active Navigation Link
// ==========================
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

function setActiveNav() {
    let currentId = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (scrollY >= sectionTop) {
            currentId = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + currentId) {
            link.classList.add("active");
        }
    });
}
window.addEventListener("scroll", setActiveNav);

// ==========================
// Button Navigation
// ==========================
const viewProjectsBtn = document.getElementById("viewProjectsBtn");
const hireMeBtn = document.getElementById("hireMeBtn");

if (viewProjectsBtn) {
    viewProjectsBtn.addEventListener("click", () => {
        document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
    });
}

if (hireMeBtn) {
    hireMeBtn.addEventListener("click", () => {
        document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    });
}

// ==========================
// Scroll Reveal Animation
// ==========================
function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
}
window.addEventListener("scroll", revealOnScroll);

// ==========================
// Typing Effect
// ==========================
const typingElement = document.getElementById("typing");
const typingText = "Tofunmi";

let index = 0;
function typeEffect() {
    if (index < typingText.length) {
        typingElement.textContent += typingText.charAt(index);
        index++;
        setTimeout(typeEffect, 100);
    }
}
typeEffect();

// ==========================
// Scroll To Top Button
// ==========================
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        scrollTopBtn.classList.add("show");
    } else {
        scrollTopBtn.classList.remove("show");
    }
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ==========================
// Form Success Message (New)
// ==========================
const contactForm = document.querySelector("#contact form");
if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        // This will show after form is submitted (works with Formspree)
        setTimeout(() => {
            alert("✅ Thank you! Your message has been sent successfully.");
            contactForm.reset();
        }, 800);
    });
}