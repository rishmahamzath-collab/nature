/*=========================

 PARALLAX EFFECT

=========================*/

let stars = document.getElementById("stars");

let moon = document.getElementById("moon");

let mountainsBack = document.getElementById("mountains_back");

let mountainsFront = document.getElementById("mountains_front");

let text = document.getElementById("text");

let btn = document.getElementById("btn");

let header = document.querySelector("header");

window.addEventListener("scroll", () => {

    let value = window.scrollY;

    if (stars)

        stars.style.transform = `translateY(${value * 0.4}px)`;

    if (moon)

        moon.style.transform = `translateY(${value * 1}px)`;

    if (mountainsBack)

        mountainsBack.style.transform = `translateY(${value * 0.25}px)`;

    if (mountainsFront)

        mountainsFront.style.transform = `translateY(${value * 0}px)`;

    if (text)

        text.style.transform = `translateY(${value * 1.3}px)`;

    if (btn)

        btn.style.transform = `translateY(${value * 0.8}px)`;

});

/*=========================

 HEADER BACKGROUND

=========================*/

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(0,0,0,.75)";

        header.style.backdropFilter = "blur(15px)";

    } else {

        header.style.background = "rgba(0,0,0,.25)";

    }

});

/*=========================

 SCROLL TO TOP

=========================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

if (topBtn) {

    topBtn.onclick = () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };

}

/*=========================

 ACTIVE NAVIGATION

=========================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/*=========================

 FADE ANIMATION

=========================*/

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll(".feature,.gallery-item,.stat-box,.testimonial")

.forEach(el => {

    observer.observe(el);

});

/*=========================

 GALLERY IMAGE HOVER

=========================*/

const galleryImages = document.querySelectorAll(".gallery-item img");

galleryImages.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transform = "scale(1.08)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";

    });

});

/*=========================

 CONTACT FORM

=========================*/

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank you! Your message has been sent successfully.");

        form.reset();

    });

}

/*=========================

 SMOOTH SCROLL

=========================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});