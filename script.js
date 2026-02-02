const products = [
    { id: 1, name: "Product 1", price: 10, image: "images/product1.jpg" },
    { id: 2, name: "Product 2", price: 15, image: "images/product2.jpg" },
    { id: 3, name: "Product 3", price: 20, image: "images/product3.jpg" }
];

let cart = [];

function displayProducts() {
    const productContainer = document.getElementById('products');
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productContainer.appendChild(productCard);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');
    
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `${item.name} - $${item.price}`;
        cartItems.appendChild(li);
        total += item.price;
    });
    
    totalPriceElement.textContent = total;
}

function checkout() {
    alert('Checkout successful! Thank you for your purchase.');
    cart = [];
    updateCartDisplay();
}

function viewCart() {
    const cartSection = document.getElementById('cart');
    cartSection.style.display = cartSection.style.display === 'none' ? 'block' : 'none';
}

window.onload = displayProducts;