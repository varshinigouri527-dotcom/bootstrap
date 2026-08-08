/* =========================
   MOBILE NAVIGATION
========================= */

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {

    navMenu.classList.toggle("active");

});


/* Close menu after clicking a link */

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

    });

});


/* =========================
   SCROLL ANIMATION
========================= */

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});


hiddenElements.forEach(function (element) {

    observer.observe(element);

});


/* =========================
   CONTACT FORM VALIDATION
========================= */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");


    /* Email pattern */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    /* Name validation */

    if (name === "") {

        formMessage.textContent =
            "Please enter your name.";

        return;
    }


    /* Email validation */

    if (email === "") {

        formMessage.textContent =
            "Please enter your email.";

        return;
    }


    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email.";

        return;
    }


    /* Message validation */

    if (message === "") {

        formMessage.textContent =
            "Please enter your message.";

        return;
    }


    /* Success */

    formMessage.textContent =
        "Message submitted successfully!";


    /* Clear form */

    contactForm.reset();

});