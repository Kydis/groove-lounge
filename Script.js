document.addEventListener("DOMContentLoaded", function () {
    // PAGE LOADER
    const pageLoader = document.getElementById("page-loader");

    if (pageLoader) {
        window.addEventListener("load", function () {
            pageLoader.classList.add("hide");
        });

        // Fallback in case the load event has already fired
        if (document.readyState === "complete") {
            pageLoader.classList.add("hide");
        }
    }

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("active");

            const isOpen = navMenu.classList.contains("active");
            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });
    }
// WHATSAPP BOOKING FORM
    const bookingForm = document.getElementById("booking-form");

    if (bookingForm) {
        bookingForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("customer-name").value.trim();
            const phone = document.getElementById("customer-phone").value.trim();
            const date = document.getElementById("booking-date").value;
            const time = document.getElementById("booking-time").value;
            const guests = document.getElementById("guest-count").value;
            const message = document.getElementById("booking-message").value.trim();

            const bookingDetails =
                "Hello Groove Lounge! I would like to request a reservation.\n\n" +
                "Name: " + name + "\n" +
                "Phone: " + phone + "\n" +
                "Date: " + date + "\n" +
                "Time: " + time + "\n" +
                "Number of guests: " + guests + "\n" +
                "Additional requests: " + (message || "None");

            const whatsappURL =
                "https://wa.me/254793563317?text=" +
                encodeURIComponent(bookingDetails);

            window.open(whatsappURL, "_blank");
        });
    }
// MENU CATEGORY FILTERING
    const categoryButtons = document.querySelectorAll(".category-btn");
    const menuCards = document.querySelectorAll(".menu-card");

    categoryButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            categoryButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const category = button.dataset.category;

            menuCards.forEach(function (card) {
                card.hidden =
                    category !== "all" &&
                    card.dataset.category !== category;
            });
        });
    });

    // SHOPPING CART
    let cart = [];

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const addButtons = document.querySelectorAll(".add-to-cart");
    const checkoutButton = document.getElementById("checkout-btn");

    function updateCart() {
        cartItems.innerHTML = "";
        // UPDATE SHOPPING BAG COUNTER
const cartCount = document.getElementById("cart-count");

if (cartCount) {
    cartCount.textContent = cart.reduce(function (total, item) {
        return total + item.quantity;
    }, 0);
}

        if (cart.length === 0) {
            cartItems.innerHTML = "<p>Your order is currently empty.</p>";
        }

        cart.forEach(function (item, index) {
            const row = document.createElement("p");
            row.textContent = item.name + " × " + item.quantity;

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";
            removeButton.type = "button";
            removeButton.style.marginLeft = "12px";

            removeButton.addEventListener("click", function () {
                cart.splice(index, 1);
                updateCart();
            });

            row.appendChild(removeButton);
            cartItems.appendChild(row);
        });

        cartTotal.textContent = "Price on request";
    }

    addButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const name = button.dataset.name;
            const existingItem = cart.find(item => item.name === name);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ name: name, quantity: 1 });
            }

            updateCart();
        });
    });
// WHATSAPP ORDER TO TABLE
if (checkoutButton) {
    checkoutButton.onclick = function () {
        if (!cart.length) {
            alert("Your cart is empty. Please add items first.");
            return;
        }

        const tableNumber = document.getElementById("table-number")?.value.trim();

        if (!tableNumber || Number(tableNumber) < 1) {
            alert("Please enter your table number.");
            return;
        }

        let total = 0;
        let message = "HELLO GROOVE LOUNGE!\n";
        message += "NEW ORDER TO TABLE\n";
        message += "Table Number: " + tableNumber + "\n\n";

        cart.forEach(function (item) {
            const lineTotal = item.price * item.quantity;
            total += lineTotal;

            message += item.name + " x " + item.quantity +
                " = KSh " + lineTotal.toLocaleString("en-KE") + "\n";
        });

        message += "\nTOTAL: KSh " + total.toLocaleString("en-KE");
        message += "\n\nPlease confirm my order. Thank you!";

        const link = "https://wa.me/254793563317?text=" +
            encodeURIComponent(message);

        window.open(link, "_blank");
    };
}
    // GALLERY LIGHTBOX
    const galleryImages = document.querySelectorAll(".gallery-image");
    const lightbox = document.getElementById("gallery-lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const galleryClose = document.getElementById("gallery-close");
    const galleryPrev = document.getElementById("gallery-prev");
    const galleryNext = document.getElementById("gallery-next");

    let currentImageIndex = 0;

    function showGalleryImage(index) {
        currentImageIndex =
            (index + galleryImages.length) % galleryImages.length;

        lightboxImage.src = galleryImages[currentImageIndex].src;
        lightboxImage.alt = galleryImages[currentImageIndex].alt;
    }

    function closeGallery() {
        lightbox.classList.remove("active");
    }

    galleryImages.forEach(function (image, index) {
        image.addEventListener("click", function () {
            showGalleryImage(index);
            lightbox.classList.add("active");
        });
    });

    galleryClose.addEventListener("click", closeGallery);

    galleryPrev.addEventListener("click", function () {
        showGalleryImage(currentImageIndex - 1);
    });

    galleryNext.addEventListener("click", function () {
        showGalleryImage(currentImageIndex + 1);
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeGallery();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") closeGallery();
        if (event.key === "ArrowRight") {
            showGalleryImage(currentImageIndex + 1);
        }
        if (event.key === "ArrowLeft") {
            showGalleryImage(currentImageIndex - 1);
        }
    });
    console.log("Groove Lounge website loaded successfully!");
// BACK TO TOP BUTTON
    const backToTop = document.getElementById("back-to-top");

    if (backToTop) {
        window.addEventListener("scroll", function () {
            backToTop.classList.toggle("show", window.scrollY > 400);
        });

        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});