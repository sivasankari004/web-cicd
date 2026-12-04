
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// CLOSE MOBILE MENU AFTER CLICK
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// PROPERTY SEARCH
const searchBtn = document.getElementById("searchBtn");
const propertyCards = document.querySelectorAll(".property-card");
const noResults = document.getElementById("noResults");
const searchMessage = document.getElementById("searchMessage");

searchBtn.addEventListener("click", () => {
    const location = document.getElementById("location").value
        .trim().toLowerCase();

    const type = document.getElementById("propertyType").value;
    const budget = document.getElementById("budget").value;

    let visibleCount = 0;

    propertyCards.forEach(card => {
        const cardLocation = card.dataset.location;
        const cardType = card.dataset.type;
        const cardPrice = Number(card.dataset.price);

        const matchesLocation =
            !location || cardLocation.includes(location);

        const matchesType =
            type === "all" || cardType === type;

        const matchesBudget =
            budget === "all" || cardPrice <= Number(budget);

        const show =
            matchesLocation && matchesType && matchesBudget;

        card.hidden = !show;

        if (show) visibleCount++;
    });

    noResults.hidden = visibleCount !== 0;

    searchMessage.textContent = visibleCount
        ? `${visibleCount} properties found.`
        : "No matching properties found.";

    document.getElementById("properties").scrollIntoView({
        behavior: "smooth"
    });
});

// PROPERTY FAVORITES
document.querySelectorAll(".favorite").forEach(button => {
    button.addEventListener("click", () => {
        const isFavorite = button.classList.toggle("active");

        button.textContent = isFavorite ? "♥" : "♡";
        button.setAttribute("aria-pressed", isFavorite);
        button.setAttribute(
            "aria-label",
            isFavorite ? "Remove saved property" : "Save property"
        );
    });
});

// CONTACT FORM
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    const formData = new FormData(contactForm);
    const name = formData.get("name");

    formMessage.textContent =
        `Thank you, ${name}! Your message has been received in this demo.`;

    formMessage.style.color = "#315b49";

    contactForm.reset();
});

// BACK TO TOP
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
