
/* =================================
   1. MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close the menu
menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close the menu after clicking a navigation link
const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.textContent = "☰";

    });

});


/* =================================
   2. BACKEND CONNECTION
================================= */

const welcomeButton = document.getElementById("welcomeButton");

const message = document.getElementById("message");


welcomeButton.addEventListener("click", async function () {

    message.textContent = "Connecting to backend...";

    welcomeButton.disabled = true;

    try {

        const response = await fetch(
            "http://127.0.0.1:5000/api/health"
        );

        if (!response.ok) {

            throw new Error("Backend request failed");

        }

        const data = await response.json();

        message.textContent = data.message;

        message.style.color = "#15803D";

    } catch (error) {

        message.textContent =
            "Unable to connect. Please start the Flask backend.";

        message.style.color = "#DC2626";

        console.error("Backend error:", error);

    } finally {

        welcomeButton.disabled = false;

    }

});
