/* ==================================================
   MOBILE NAVIGATION
================================================== */

const menuBtn = document.getElementById("menuBtn");

const navMenu = document.getElementById("navMenu");


menuBtn.addEventListener("click", function () {

    navMenu.classList.toggle("active");

});


/* Close mobile menu when a link is clicked */

const navLinks = document.querySelectorAll(".nav-menu a");


navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

    });

});


/* ==================================================
   SCROLL ANIMATION
================================================== */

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


/* ==================================================
   CONTACT FORM VALIDATION
================================================== */

const contactForm = document.getElementById("contactForm");


contactForm.addEventListener("submit", function (event) {

    /* Stop the page from refreshing */

    event.preventDefault();


    /* Get form values */

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();


    const formMessage =
        document.getElementById("formMessage");


    /* Email validation */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    /* Check name */

    if (name === "") {

        formMessage.textContent =
            "Please enter your name.";

        return;
    }


    /* Check email */

    if (email === "") {

        formMessage.textContent =
            "Please enter your email.";

        return;
    }


    /* Check valid email */

    if (!emailPattern.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        return;
    }


    /* Check message */

    if (message === "") {

        formMessage.textContent =
            "Please enter your message.";

        return;
    }


    /* Everything is valid */

    formMessage.textContent =
        "Message submitted successfully!";


    /* Clear form */

    contactForm.reset();

});