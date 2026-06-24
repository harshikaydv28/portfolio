// ==============================
// SMOOTH SCROLL
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(
            this.getAttribute("href")
        ).scrollIntoView({

            behavior: "smooth"

        });

    });

});

// ==============================
// SCROLL REVEAL
// ==============================

const reveals =
document.querySelectorAll(

    ".glass-card, .skill-card, .project-card, .timeline-item"

);

function revealOnScroll() {

    reveals.forEach(element => {

        const windowHeight =
        window.innerHeight;

        const revealTop =
        element.getBoundingClientRect().top;

        const revealPoint = 100;

        if (revealTop < windowHeight - revealPoint) {

            element.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

// ==============================
// NAVBAR EFFECT
// ==============================

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background =
        "rgba(10,10,20,.75)";

        navbar.style.backdropFilter =
        "blur(30px)";

    } else {

        navbar.style.background =
        "rgba(255,255,255,.03)";

    }

});

// ==============================
// TYPEWRITER EFFECT
// ==============================

const title =
document.querySelector(".hero-title");

const originalText =
title.innerHTML;

title.innerHTML = "";

let i = 0;

function typeWriter() {

    if (i < originalText.length) {

        title.innerHTML +=
        originalText.charAt(i);

        i++;

        setTimeout(
            typeWriter,
            30
        );

    }

}

window.onload = typeWriter;

// ==============================
// MOUSE GLOW
// ==============================

const glow =
document.createElement("div");

glow.classList.add("mouse-glow");

document.body.appendChild(glow);

document.addEventListener("mousemove", e => {

    glow.style.left =
    e.clientX + "px";

    glow.style.top =
    e.clientY + "px";

});

// ==============================
// FLOATING CARDS
// ==============================

const cards =
document.querySelectorAll(

    ".project-card"

);

cards.forEach((card, index) => {

    card.style.animation =
    `floatCard ${
        4 + index
    }s ease-in-out infinite`;

});

// ==============================
// COUNTER ANIMATION
// ==============================

const counters =
document.querySelectorAll(

    ".counter"

);

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target =
        +counter.getAttribute(
            "data-target"
        );

        const current =
        +counter.innerText;

        const increment =
        target / 100;

        if (current < target) {

            counter.innerText =
            `${Math.ceil(
                current + increment
            )}`;

            setTimeout(
                updateCounter,
                20
            );

        } else {

            counter.innerText =
            target;

        }

    };

    updateCounter();

});

// ==============================
// PARALLAX EFFECT
// ==============================

window.addEventListener("mousemove", e => {

    const moveX =
    (e.clientX -
    window.innerWidth / 2) / 30;

    const moveY =
    (e.clientY -
    window.innerHeight / 2) / 30;

    document.querySelectorAll(

        ".hero-blur"

    ).forEach(blob => {

        blob.style.transform =
        `translate(${moveX}px,
        ${moveY}px)`;

    });

});

// ==============================
// RANDOM PARTICLE BACKGROUND
// ==============================

const particleContainer =
document.createElement("div");

particleContainer.classList.add(

    "particle-container"

);

document.body.appendChild(

    particleContainer

);

for (let i = 0; i < 80; i++) {

    const particle =
    document.createElement("span");

    particle.classList.add(

        "particle"

    );

    particle.style.left =
    Math.random() * 100 + "%";

    particle.style.top =
    Math.random() * 100 + "%";

    particle.style.animationDuration =
    Math.random() * 10 + 5 + "s";

    particleContainer.appendChild(

        particle

    );

}

// ==============================
// PROJECT CARD TILT
// ==============================

document.querySelectorAll(

    ".project-card"

).forEach(card => {

    card.addEventListener(

        "mousemove",

        e => {

            const rect =
            card.getBoundingClientRect();

            const x =
            e.clientX - rect.left;

            const y =
            e.clientY - rect.top;

            const rotateX =
            -(y - rect.height / 2) / 20;

            const rotateY =
            (x - rect.width / 2) / 20;

            card.style.transform =

            `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.04)
            `;

        }

    );

    card.addEventListener(

        "mouseleave",

        () => {

            card.style.transform =

            `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            scale(1)
            `;

        }

    );

});

// ==============================
// ACTIVE NAV LINKS
// ==============================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(

    ".nav-links a"

);

window.addEventListener(

    "scroll",

    () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
            section.offsetTop;

            if (

                pageYOffset >=
                sectionTop - 200

            ) {

                current =
                section.getAttribute(
                    "id"
                );

            }

        });

        navLinks.forEach(link => {

            link.classList.remove(

                "active"

            );

            if (

                link.getAttribute(

                    "href"

                ) === "#" + current

            ) {

                link.classList.add(

                    "active"

                );

            }

        });

    }

);

console.log(
"Portfolio Loaded Successfully 🚀"
);

// =========================
// GSAP ANIMATIONS
// =========================

gsap.registerPlugin(

    ScrollTrigger

);

gsap.from(

    ".hero-title",

    {

        y:100,

        opacity:0,

        duration:1.5,

        ease:"power4.out"

    }

);

gsap.from(

    ".hero-description",

    {

        y:50,

        opacity:0,

        delay:.5,

        duration:1.2

    }

);

gsap.utils.toArray(

    ".glass-card"

).forEach(card=>{

    gsap.from(

        card,

        {

            scrollTrigger:card,

            y:80,

            opacity:0,

            duration:1

        }

    );

});

gsap.utils.toArray(

    ".project-card"

).forEach(card=>{

    gsap.from(

        card,

        {

            scrollTrigger:card,

            scale:.8,

            opacity:0,

            duration:.8

        }

    );

});

// =========================
// THREE JS BACKGROUND
// =========================

const scene =
new THREE.Scene();

const camera =
new THREE.PerspectiveCamera(

75,

window.innerWidth /
window.innerHeight,

0.1,

1000

);

const renderer =
new THREE.WebGLRenderer({

canvas:
document.getElementById(

"bgCanvas"

),

alpha:true

});

renderer.setSize(

window.innerWidth,

window.innerHeight

);

camera.position.z = 5;

const geometry =
new THREE.BufferGeometry();

const vertices = [];

for(let i=0;i<4000;i++){

vertices.push(

(Math.random()-0.5)*20

);

vertices.push(

(Math.random()-0.5)*20

);

vertices.push(

(Math.random()-0.5)*20

);

}

geometry.setAttribute(

'position',

new THREE.Float32BufferAttribute(

vertices,

3

)

);

const material =
new THREE.PointsMaterial({

size:0.03,

color:0x8b5cf6

});

const stars =
new THREE.Points(

geometry,

material

);

scene.add(stars);

function animate(){

requestAnimationFrame(

animate

);

stars.rotation.y += 0.0004;

stars.rotation.x += 0.0002;

renderer.render(

scene,

camera

);

}

animate();

window.addEventListener(

'resize',

()=>{

camera.aspect =

window.innerWidth /
window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(

window.innerWidth,

window.innerHeight

);

}

);