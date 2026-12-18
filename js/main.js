// ===== Khalid: Navbar - open and close the mobile menu =====
var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");

menuBtn.onclick = function () {
    navLinks.classList.toggle("open");
};

// ===== Khalid + Basmala: Theme button - switch between dark and light =====
// (the button itself is styled inside Khalid's navbar CSS)
var themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }
};

// ===== Yasmin: Features - animated counters =====
var counters = document.querySelectorAll(".counter");

counters.forEach(function (counter) {
    var target = Number(counter.getAttribute("data-target"));
    var count = 0;
    var step = Math.ceil(target / 50);
    var timer = setInterval(function () {
        count = count + step;
        if (count >= target) {
            count = target;
            clearInterval(timer);
        }
        counter.textContent = count + "+";
    }, 30);
});

// ===== Mohamed Mondy: Menu - filter the cards by category =====
var filterBtns = document.querySelectorAll(".filter-btn");
var menuCards = document.querySelectorAll(".menu-card");

filterBtns.forEach(function (btn) {
    btn.onclick = function () {
        filterBtns.forEach(function (b) {
            b.classList.remove("active");
        });
        btn.classList.add("active");

        var filter = btn.getAttribute("data-filter");

        menuCards.forEach(function (card) {
            var category = card.getAttribute("data-category");
            if (filter === "all" || filter === category) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        });
    };
});

// ===== Mohamed Hamed: Testimonials - show a random review =====
var quotes = [
    "The best coffee near the university!",
    "The pancakes with honey are amazing.",
    "A quiet and cozy place for studying.",
    "Great prices and a friendly team."
];
var quoteBtn = document.getElementById("quoteBtn");
var randomQuote = document.getElementById("randomQuote");

quoteBtn.onclick = function () {
    var index = Math.floor(Math.random() * quotes.length);
    randomQuote.textContent = '"' + quotes[index] + '"';
};

// ===== Tagreed: Contact form - check the fields, then show a message =====
var contactForm = document.getElementById("contactForm");
var formMessage = document.getElementById("formMessage");

contactForm.onsubmit = function (event) {
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        formMessage.textContent = "Please fill in all the fields.";
        formMessage.style.color = "red";
    } else if (email.indexOf("@") === -1) {
        formMessage.textContent = "Please write a correct email.";
        formMessage.style.color = "red";
    } else {
        formMessage.textContent = "Thank you, " + name + ". Your message was checked, but nothing is sent from this page.";
        formMessage.style.color = "green";
        contactForm.reset();
    }
};

// ===== Habiba: Footer - back to top button =====
var topBtn = document.getElementById("topBtn");

window.onscroll = function () {
    if (window.scrollY > 400) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
};

topBtn.onclick = function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
};