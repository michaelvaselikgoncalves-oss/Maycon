const products = [
    {
        id: 1,
        name: "Headphone Nexa Pro",
        category: "audio",
        categoryName: "Áudio",
        price: 299.90,
        icon: "🎧",
        description: "Som potente com cancelamento de ruído."
    },
    {
        id: 2,
        name: "Smartphone Nexa X",
        category: "celular",
        categoryName: "Celulares",
        price: 1899.90,
        icon: "📱",
        description: "Tela AMOLED e câmera de alta qualidade."
    },
    {
        id: 3,
        name: "Teclado Mecânico RGB",
        category: "gamer",
        categoryName: "Gamer",
        price: 249.90,
        icon: "⌨️",
        description: "Switches mecânicos e iluminação RGB."
    },
    {
        id: 4,
        name: "Mouse Gamer Ultra",
        category: "gamer",
        categoryName: "Gamer",
        price: 159.90,
        icon: "🖱️",
        description: "Precisão profissional para seus jogos."
    },
    {
        id: 5,
        name: "Smartwatch Nexa Fit",
        category: "acessorios",
        categoryName: "Acessórios",
        price: 349.90,
        icon: "⌚",
        description: "Monitore seu dia com estilo."
    },
    {
        id: 6,
        name: "Caixa de Som Bluetooth",
        category: "audio",
        categoryName: "Áudio",
        price: 199.90,
        icon: "🔊",
        description: "Som potente em qualquer lugar."
    },
    {
        id: 7,
        name: "Power Bank 20.000mAh",
        category: "acessorios",
        categoryName: "Acessórios",
        price: 129.90,
        icon: "🔋",
        description: "Energia para seus dispositivos."
    },
    {
        id: 8,
        name: "Controle Gamer Pro",
        category: "gamer",
        categoryName: "Gamer",
        price: 279.90,
        icon: "🎮",
        description: "Controle confortável e preciso."
    }
];

let cart = [];

function formatPrice(price) {
    return price.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function displayProducts(list = products) {

    const container = document.getElementById("productsContainer");

    if (list.length === 0) {
        container.innerHTML = `
            <p style="color:#888; grid-column:1/-1;">
                Nenhum produto encontrado.
            </p>
        `;
        return;
    }

    container.innerHTML = list.map(product => `
        <div class="product">

            <div class="product-image">
                ${product.icon}
            </div>

            <div class="product-info">

                <div class="product-category">
                    ${product.categoryName}
                </div>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="price">
                    ${formatPrice(product.price)}
                </div>

                <button class="add-button"
                    onclick="addToCart(${product.id})">
                    Adicionar ao carrinho
                </button>

            </div>

        </div>
    `).join("");
}

function addToCart(id) {

    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    showToast();
}

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
}

function updateCart() {

    const container = document.getElementById("cartItems");
    const count = document.getElementById("cartCount");
    const total = document.getElementById("cartTotal");

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    count.textContent = totalItems;
    total.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {

        container.innerHTML = `
            <p class="empty">
                Seu carrinho está vazio.
            </p>
        `;

        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-product">

            <div class="cart-product-icon">
                ${item.icon}
            </div>

            <div class="cart-product-info">
                <h4>${item.name}</h4>
                <p>
                    ${formatPrice(item.price)}
                    × ${item.quantity}
                </p>
            </div>

            <button class="remove"
                onclick="removeFromCart(${item.id})">
                ✕
            </button>

        </div>
    `).join("");
}

function openCart() {

    document.getElementById("cart")
        .classList.add("active");

    document.getElementById("cartOverlay")
        .classList.add("active");
}

function closeCart() {

    document.getElementById("cart")
        .classList.remove("active");

    document.getElementById("cartOverlay")
        .classList.remove("active");
}

function filterProducts(category) {

    if (category === "todos") {
        displayProducts(products);
        return;
    }

    const filtered = products.filter(
        product => product.category === category
    );

    displayProducts(filtered);
}

function searchProducts() {

    const search = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(search) ||
        product.categoryName.toLowerCase().includes(search)
    );

    displayProducts(filtered);
}

document
    .getElementById("searchInput")
    .addEventListener("input", searchProducts);

function scrollToProducts() {

    document
        .getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });
}

function showToast() {

    const toast = document.getElementById("toast");

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

function checkout() {

    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    alert(
        "Compra iniciada! 🛍️\n\n" +
        "Total: " + formatPrice(total) +
        "\n\nObrigado por comprar na Nexa Store!"
    );
}

displayProducts();
updateCart();
