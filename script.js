// =====================================
// PAGE LOADER
// =====================================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader")
            .classList.add("hidden");

    }, 1200);

});


// =====================================
// TYPING ANIMATION
// =====================================

const typingElement = document.getElementById("typing");

const words = [
    "Cloud & DevOps Enthusiast",
    "Web Developer",
    "Cybersecurity Learner",
    "Technology Explorer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typingEffect, 1300);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex = (wordIndex + 1) % words.length;

        }

    }

    setTimeout(typingEffect, deleting ? 45 : 90);

}

typingEffect();


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    menuBtn.innerHTML = navLinks.classList.contains("open")
        ? '<i class="fas fa-xmark"></i>'
        : '<i class="fas fa-bars"></i>';

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    });

});


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {

    observer.observe(element);

});


// =====================================
// CUSTOM CURSOR
// =====================================

const cursor = document.querySelector(".cursor");

const follower = document.querySelector(".cursor-follower");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    document.addEventListener("mousemove", (event) => {

        cursor.style.left = event.clientX + "px";

        cursor.style.top = event.clientY + "px";

        follower.style.left = event.clientX + "px";

        follower.style.top = event.clientY + "px";

    });

}


// =====================================
// DARK / LIGHT MODE
// =====================================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const isLight =
        document.body.classList.contains("light");

    themeToggle.innerHTML = isLight
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';

    localStorage.setItem("portfolioTheme",
        isLight ? "light" : "dark");

});


// Load saved theme

if (localStorage.getItem("portfolioTheme") === "light") {

    document.body.classList.add("light");

    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';

}


// =====================================
// PARTICLE BACKGROUND
// =====================================

const canvas = document.getElementById("particles");

const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;

    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";

    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


class Particle {

    constructor() {

        this.x = Math.random() * window.innerWidth;

        this.y = Math.random() * window.innerHeight;

        this.size = Math.random() * 2 + 0.5;

        this.speedX = (Math.random() - 0.5) * 0.5;

        this.speedY = (Math.random() - 0.5) * 0.5;

    }

    update() {

        this.x += this.speedX;

        this.y += this.speedY;

        if (this.x < 0 || this.x > window.innerWidth)
            this.speedX *= -1;

        if (this.y < 0 || this.y > window.innerHeight)
            this.speedY *= -1;

    }

    draw() {

        ctx.fillStyle = "#00e5ff";

        ctx.beginPath();

        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        ctx.fill();

    }

}


function createParticles() {

    particles = [];

    const amount = Math.min(
        90,
        Math.floor(window.innerWidth / 15)
    );

    for (let i = 0; i < amount; i++) {

        particles.push(new Particle());

    }

}

createParticles();

window.addEventListener("resize", createParticles);


function animateParticles() {

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle, index) => {

        particle.update();

        particle.draw();

        for (let j = index + 1; j < particles.length; j++) {

            const dx = particle.x - particles[j].x;

            const dy = particle.y - particles[j].y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 110) {

                ctx.beginPath();

                ctx.strokeStyle =
                    `rgba(0,229,255,${0.12 * (1 - distance / 110)})`;

                ctx.lineWidth = 0.6;

                ctx.moveTo(particle.x, particle.y);

                ctx.lineTo(particles[j].x, particles[j].y);

                ctx.stroke();

            }

        }

    });

    requestAnimationFrame(animateParticles);

}

animateParticles();


// =====================================
// ACTIVE NAVIGATION
// =====================================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// =====================================
// SMOOTH PROJECT CARD TILT
// =====================================

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mousemove", (event) => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;

        const y = event.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -6;

        const rotateY = ((x / rect.width) - 0.5) * 6;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "none";

    });

});
