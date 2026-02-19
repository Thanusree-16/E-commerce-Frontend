const products = [
    { id: 1, name: "Laptop", price: 50000, category: "electronics", image: "https://via.placeholder.com/200?text=Laptop" },
    { id: 2, name: "Headphones", price: 2000, category: "electronics", image: "https://via.placeholder.com/200?text=Headphones" },
    { id: 3, name: "T-Shirt", price: 799, category: "fashion", image: "https://via.placeholder.com/200?text=T-Shirt" },
    { id: 4, name: "Jeans", price: 1499, category: "fashion", image: "https://via.placeholder.com/200?text=Jeans" },
    { id: 5, name: "Shoes", price: 2999, category: "footwear", image: "https://via.placeholder.com/200?text=Shoes" }
];

let cart = [];

const container = document.getElementById("productContainer");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const total = document.getElementById("total");

function renderProducts(list) {
    container.innerHTML = "";
    list.forEach(product => {
        container.innerHTML += `
            <div class="product">
                <img src="${product.image}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button class="add" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="buy" onclick="buyNow(${product.id})">Buy Now</button>
            </div>
        `;
    });
}

renderProducts(products);

function filterCategory(category) {
    if (category === "all") {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";
    let sum = 0;
    cart.forEach(item => {
        cartItems.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
        sum += item.price;
    });
    cartCount.innerText = cart.length;
    total.innerText = sum;
}

function buyNow(id) {
    const product = products.find(p => p.id === id);
    alert("Buying " + product.name + " for ₹" + product.price);
}

function openCart() {
    document.getElementById("cartSidebar").style.right = "0";
}

function closeCart() {
    document.getElementById("cartSidebar").style.right = "-300px";
}

function checkout() {
    if (cart.length === 0) {
        alert("Cart is empty!");
    } else {
        alert("Order placed successfully!");
        cart = [];
        updateCart();
        closeCart();
    }
}
