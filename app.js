
// Kaagaz & Kalam - Product Catalogue

const products = [
    {
        id: 1,
        name: "Pastel Dreams Notebook",
        price: 249,
        category: "Notebooks",
        image: "📓"
    },
    {
        id: 2,
        name: "The Daily Planner",
        price: 349,
        category: "Planners",
        image: "📔"
    },
    {
        id: 3,
        name: "Colour Pop Pen Set",
        price: 199,
        category: "Pens",
        image: "🖊️"
    },
    {
        id: 4,
        name: "Sticky Note Collection",
        price: 149,
        category: "Accessories",
        image: "🗒️"
    },
    {
        id: 5,
        name: "Creative Journal",
        price: 299,
        category: "Notebooks",
        image: "📒"
    },
    {
        id: 6,
        name: "Desk Organiser",
        price: 449,
        category: "Desk Essentials",
        image: "🗃️"
    },
    {
        id: 7,
        name: "Highlighter Set",
        price: 179,
        category: "Pens",
        image: "🖍️"
    },
    {
        id: 8,
        name: "Study Essentials Kit",
        price: 599,
        category: "Combos",
        image: "🎁"
    }
];

// Display products on the webpage

const productContainer = document.getElementById("product-container");

function displayProducts() {
    productContainer.replaceChildren();

    products.forEach((product) => {
        const productCard = document.createElement("div");
        productCard.classList.add("product-card");

        const productImage = document.createElement("div");
        productImage.classList.add("product-image");
        productImage.textContent = product.image;

        const productCategory = document.createElement("p");
        productCategory.classList.add("product-category");
        productCategory.textContent = product.category;

        const productName = document.createElement("h3");
        productName.textContent = product.name;

        const productPrice = document.createElement("p");
        productPrice.classList.add("product-price");
        productPrice.textContent = `₹${product.price}`;

        const addButton = document.createElement("button");
        addButton.classList.add("add-button");
        addButton.textContent = "Add to Cart";
        addButton.dataset.id = product.id;

        productCard.append(
            productImage,
            productCategory,
            productName,
            productPrice,
            addButton
        );

        productContainer.appendChild(productCard);
    });
}

// Run the function
displayProducts();


// Shopping Cart State

let cart = {};

// Save cart to LocalStorage
function saveCart() {
    localStorage.setItem("kaagazCart", JSON.stringify(cart));
}

function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    updateCartCount();
    renderCart();
}

// Add product to cart

function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;

    saveCart();
    updateCartCount();
    renderCart();
}


// Change product quantity

function changeQuantity(id, delta) {
    cart[id] = (cart[id] || 0) + delta;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart();
    updateCartCount();
    renderCart();
}


// Update cart item count
function updateCartCount() {
    const cartCount = Object.values(cart).reduce(
        (sum, quantity) => sum + quantity,
        0
    );

    document.getElementById("cart-count").textContent = cartCount;
}

// Connect Add to Cart buttons
productContainer.addEventListener("click", (event) => {
    const button = event.target.closest(".add-button");

    if (!button) return;

    const productId = Number(button.dataset.id);
    addToCart(productId);
});


// Remove an item completely

function removeItem(id) {
    delete cart[id];

    saveCart();
    updateCartCount();
    renderCart();
}


// Calculate cart totals
function calculateTotals() {
    const subtotal = Object.keys(cart).reduce((sum, id) => {
        const product = products.find(
            (item) => item.id === Number(id)
        );

        return sum + product.price * cart[id];
    }, 0);

    const delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;

    return {
        subtotal,
        delivery,
        total: subtotal + delivery
    };
}

// Format prices in Indian Rupees
function formatPrice(amount) {
    return amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });
}


// Display shopping cart
function renderCart() {
    const cartContainer = document.getElementById("cart-container");
    const checkoutButton = document.getElementById("checkout-button");

    cartContainer.replaceChildren();

    const cartIds = Object.keys(cart);

    if (cartIds.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.classList.add("empty-cart");
        emptyMessage.textContent = "Your cart is empty. Let's find something lovely!";
        cartContainer.appendChild(emptyMessage);

        checkoutButton.disabled = true;
    } else {
        checkoutButton.disabled = false;

        const table = document.createElement("table");
        table.classList.add("cart-table");

        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");

        ["Product", "Price", "Quantity", "Total", "Action"].forEach((heading) => {
            const th = document.createElement("th");
            th.textContent = heading;
            headerRow.appendChild(th);
        });

        thead.appendChild(headerRow);
        table.appendChild(thead);

        const tbody = document.createElement("tbody");

        cartIds.forEach((id) => {
            const product = products.find(
                (item) => item.id === Number(id)
            );

            const quantity = cart[id];
            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = product.name;

            const priceCell = document.createElement("td");
            priceCell.textContent = formatPrice(product.price);

            const quantityCell = document.createElement("td");

            const minusButton = document.createElement("button");
            minusButton.textContent = "−";
            minusButton.classList.add("quantity-button");
            minusButton.dataset.action = "decrease";
            minusButton.dataset.id = id;
            minusButton.setAttribute("aria-label", `Decrease ${product.name} quantity`);

            const quantityText = document.createElement("span");
            quantityText.textContent = quantity;

            const plusButton = document.createElement("button");
            plusButton.textContent = "+";
            plusButton.classList.add("quantity-button");
            plusButton.dataset.action = "increase";
            plusButton.dataset.id = id;
            plusButton.setAttribute("aria-label", `Increase ${product.name} quantity`);

            quantityCell.append(minusButton, quantityText, plusButton);

            const totalCell = document.createElement("td");
            totalCell.textContent = formatPrice(product.price * quantity);

            const actionCell = document.createElement("td");

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";
            removeButton.classList.add("remove-button");
            removeButton.dataset.action = "remove";
            removeButton.dataset.id = id;

            actionCell.appendChild(removeButton);

            row.append(
                nameCell,
                priceCell,
                quantityCell,
                totalCell,
                actionCell
            );

            tbody.appendChild(row);
        });

        table.appendChild(tbody);
        cartContainer.appendChild(table);
    }

    // Update price summary
    const totals = calculateTotals();

    document.getElementById("subtotal").textContent =
        formatPrice(totals.subtotal);

    document.getElementById("delivery").textContent =
        formatPrice(totals.delivery);

    document.getElementById("total").textContent =
        formatPrice(totals.total);
}

// Handle cart quantity and remove buttons
document.getElementById("cart-container").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "increase") {
        changeQuantity(id, 1);
    } else if (action === "decrease") {
        changeQuantity(id, -1);
    } else if (action === "remove") {
        removeItem(id);
    }
});

// Display initial empty cart
renderCart();



// Restore saved cart

function loadCart() {
    try {
        const savedCart = localStorage.getItem("kaagazCart");

        if (savedCart) {
            const parsedCart = JSON.parse(savedCart);

            if (
                parsedCart &&
                typeof parsedCart === "object" &&
                !Array.isArray(parsedCart)
            ) {
                cart = Object.fromEntries(
                    Object.entries(parsedCart).filter(([id, quantity]) =>
                        products.some(product => product.id === Number(id)) &&
                        Number.isSafeInteger(quantity) &&
                        quantity > 0
                    )
                );
            }
        }
    } catch (error) {
        console.error("Unable to load saved cart:", error);
        cart = {};
    }
}

// Load saved data and update the page
loadCart();
updateCartCount();
renderCart();


// Checkout Preview

const checkoutButton = document.getElementById("checkout-button");
const checkoutModal = document.getElementById("checkout-modal");

checkoutButton.addEventListener("click", () => {
    if (Object.keys(cart).length === 0) return;

    const checkoutItems = document.getElementById("checkout-items");
    checkoutItems.replaceChildren();

    Object.keys(cart).forEach((id) => {
        const product = products.find(
            (item) => item.id === Number(id)
        );

        const quantity = cart[id];

        const itemRow = document.createElement("div");
        itemRow.classList.add("checkout-item");

        const itemName = document.createElement("span");
        itemName.textContent = `${product.name} × ${quantity}`;

        const itemPrice = document.createElement("span");
        itemPrice.textContent = formatPrice(product.price * quantity);

        itemRow.append(itemName, itemPrice);
        checkoutItems.appendChild(itemRow);
    });

    const totals = calculateTotals();

    document.getElementById("checkout-subtotal").textContent =
        formatPrice(totals.subtotal);

    document.getElementById("checkout-delivery").textContent =
        formatPrice(totals.delivery);

    document.getElementById("checkout-total").textContent =
        formatPrice(totals.total);

    checkoutModal.showModal();
});
