var cart = [];

var addButtons = document.querySelectorAll(".add-btn");
var filterButtons = document.querySelectorAll(".filter-btn");
var categoryCards = document.querySelectorAll(".category-card");
var productCards = document.querySelectorAll(".product-card");
var menuToggle = document.getElementById("menuToggle");
var navLinks = document.getElementById("navLinks");
var contactForm = document.getElementById("contactForm");
var formMessage = document.getElementById("formMessage");

var cartButton = document.getElementById("cartButton");
var cartCountElement = document.getElementById("cartCount");
var cartPanel = document.getElementById("cartPanel");
var cartOverlay = document.getElementById("cartOverlay");
var cartClose = document.getElementById("cartClose");
var cartItems = document.getElementById("cartItems");
var cartItemsCount = document.getElementById("cartItemsCount");
var cartTotal = document.getElementById("cartTotal");
var cartMessage = document.getElementById("cartMessage");
var checkoutButton = document.getElementById("checkoutButton");
var clearCartButton = document.getElementById("clearCartButton");

function saveCart() {
    try {
        localStorage.setItem("shaghafCart", JSON.stringify(cart));
    } catch (error) {
        return;
    }
}

function loadCart() {
    try {
        var saved = localStorage.getItem("shaghafCart");

        if (saved) {
            cart = JSON.parse(saved);
        }

        if (!Array.isArray(cart)) {
            cart = [];
        }
    } catch (error) {
        cart = [];
    }
}

function findItem(id) {
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].id === id) {
            return cart[i];
        }
    }

    return null;
}

function getTotalQuantity() {
    var total = 0;

    for (var i = 0; i < cart.length; i++) {
        total = total + cart[i].quantity;
    }

    return total;
}

function getTotalPrice() {
    var total = 0;

    for (var i = 0; i < cart.length; i++) {
        total = total + cart[i].price * cart[i].quantity;
    }

    return total;
}

function showCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="cart-empty">سلتك فاضية، ابدأ بإضافة إطلالة من المتجر.</p>';
        return;
    }

    var html = "";

    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];

        html = html +
            '<div class="cart-item">' +
                '<div class="cart-item-image">' +
                    '<img src="' + item.image + '" alt="' + item.name + '">' +
                '</div>' +
                '<div class="cart-item-info">' +
                    '<h4>' + item.name + '</h4>' +
                    '<span class="cart-item-price">' + item.price + ' $</span>' +
                    '<div class="quantity-controls">' +
                        '<button class="qty-btn" data-action="decrease" data-id="' + item.id + '" aria-label="إنقاص الكمية">−</button>' +
                        '<span class="qty-number">' + item.quantity + '</span>' +
                        '<button class="qty-btn" data-action="increase" data-id="' + item.id + '" aria-label="زيادة الكمية">+</button>' +
                    '</div>' +
                '</div>' +
                '<div class="cart-item-side">' +
                    '<span class="cart-item-total">' + item.price * item.quantity + ' $</span>' +
                    '<button class="remove-btn" data-action="remove" data-id="' + item.id + '">حذف</button>' +
                '</div>' +
            '</div>';
    }

    cartItems.innerHTML = html;
}

function updateCart() {
    var quantity = getTotalQuantity();

    cartCountElement.textContent = quantity;
    cartItemsCount.textContent = quantity;
    cartTotal.textContent = getTotalPrice() + " $";

    checkoutButton.disabled = cart.length === 0;
    clearCartButton.disabled = cart.length === 0;

    showCartItems();
    saveCart();
}

function addToCart(button) {
    var card = button.closest(".product-card");
    var id = card.getAttribute("data-id");
    var item = findItem(id);

    if (item) {
        item.quantity = item.quantity + 1;
    } else {
        cart.push({
            id: id,
            name: card.querySelector("h3").textContent,
            price: Number(card.getAttribute("data-price")),
            image: card.querySelector("img").getAttribute("src"),
            quantity: 1
        });
    }

    cartMessage.textContent = "";
    updateCart();

    button.textContent = "تمت الإضافة ✓";
    button.classList.add("added");

    setTimeout(function () {
        button.textContent = "أضف إلى السلة";
        button.classList.remove("added");
    }, 1200);
}

function changeQuantity(id, amount) {
    var item = findItem(id);

    if (!item) {
        return;
    }

    item.quantity = item.quantity + amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

function removeItem(id) {
    cart = cart.filter(function (item) {
        return item.id !== id;
    });

    updateCart();
}

function openCart() {
    cartPanel.classList.add("open");
    cartOverlay.classList.add("open");
    cartPanel.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
}

function closeCart() {
    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("open");
    cartPanel.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
}

function checkout() {
    if (cart.length === 0) {
        return;
    }

    var total = getTotalPrice();

    cart = [];
    updateCart();
    cartMessage.textContent = "تم استلام طلبك بمجموع " + total + " $. شكراً لتسوقك من شغوف.";
}

function filterProducts(category) {
    for (var i = 0; i < productCards.length; i++) {
        var card = productCards[i];
        var cardCategory = card.getAttribute("data-category");

        if (category === "all" || cardCategory === category) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }
    }

    for (var j = 0; j < filterButtons.length; j++) {
        var button = filterButtons[j];

        if (button.getAttribute("data-category") === category) {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
        }
    }
}

for (var i = 0; i < addButtons.length; i++) {
    addButtons[i].addEventListener("click", function () {
        addToCart(this);
    });
}

for (var j = 0; j < filterButtons.length; j++) {
    filterButtons[j].addEventListener("click", function () {
        filterProducts(this.getAttribute("data-category"));
    });
}

for (var k = 0; k < categoryCards.length; k++) {
    categoryCards[k].addEventListener("click", function () {
        filterProducts(this.getAttribute("data-category"));
        document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });
}

cartItems.addEventListener("click", function (event) {
    var action = event.target.getAttribute("data-action");
    var id = event.target.getAttribute("data-id");

    if (action === "increase") {
        changeQuantity(id, 1);
    } else if (action === "decrease") {
        changeQuantity(id, -1);
    } else if (action === "remove") {
        removeItem(id);
    }
});

cartButton.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
checkoutButton.addEventListener("click", checkout);

clearCartButton.addEventListener("click", function () {
    cart = [];
    cartMessage.textContent = "";
    updateCart();
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeCart();
    }
});

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

var menuLinks = navLinks.querySelectorAll("a");

for (var m = 0; m < menuLinks.length; m++) {
    menuLinks[m].addEventListener("click", function () {
        navLinks.classList.remove("open");
    });
}

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.textContent = "وصلتنا رسالتك، شكراً لتواصلك مع شغوف.";
    contactForm.reset();
});

loadCart();
updateCart();
