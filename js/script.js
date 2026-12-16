alert("Welcome to Mochi Hugs! A Little World of Fluff 💗");
const greetingElement = document.getElementById("greeting");
if (greetingElement) {
    const currentHour = new Date().getHours();

    if (currentHour < 12) {
        greetingElement.textContent = "Good Morning! Welcome to Mochi Hugs 💗";
    } else if (currentHour < 17) {
        greetingElement.textContent = "Good Afternoon! Time for some cuddles 🧸";
    } else if (currentHour < 21) {
        greetingElement.textContent = "Good Evening! Explore our plushies ✨";
    } else {
        greetingElement.textContent = "Good Night! Sweet dreams 💗";
    }
}
const themeButton = document.getElementById("theme-toggle");

if (themeButton) {

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            themeButton.textContent = "☀️ Light";
        } else {
            themeButton.textContent = "🌙 Dark";
        }

    });

}

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const error = document.getElementById("form-error");
        const success = document.getElementById("form-success");

        error.textContent = "";
        success.textContent = "";

        if (name.length < 3) {
            error.textContent = "Name must contain at least 3 characters.";
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            error.textContent = "Please enter a valid email address.";
            return;
        }

        if (message.length < 10) {
            error.textContent = "Message must contain at least 10 characters.";
            return;
        }

        success.textContent = "Thank you! Your form is valid. 💗";

        contactForm.reset();
    });
}


const externalLinks = document.querySelectorAll(".external-link");

externalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const confirmed = confirm(
            "Do you want to visit " + link.textContent + "?"
        );

        if (!confirmed) {
            event.preventDefault();
        }
    });
});

const backToTopButton = document.getElementById("back-to-top");

if (backToTopButton) {

    backToTopButton.style.display = "none";

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            backToTopButton.style.display = "block";
        } else {
            backToTopButton.style.display = "none";
        }
    });

    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

let cart = {};

const cartCountElement = document.getElementById("cart-count");

function updateCartCount() {

    let totalItems = Object.values(cart).reduce(
        (total, quantity) => total + quantity, 0
    );

    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}
document.querySelectorAll(".add-to-cart").forEach(button => {

    button.addEventListener("click", function() {

        const product = this.dataset.product;

        cart[product] = (cart[product] || 0) + 1;

        updateCartCount();

    });

});
document.querySelectorAll(".remove-from-cart").forEach(button => {

    button.addEventListener("click", function() {

        const product = this.dataset.product;

        if (cart[product] && cart[product] > 0) {

            cart[product]--;

            if (cart[product] === 0) {
                delete cart[product];
            }

            updateCartCount();

        } else {
            alert("This product is not in your cart! 💗");
        }

    });

});
