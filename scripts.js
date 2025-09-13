// script.js

// --- To-Do List App Functions ---
function saveTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  return JSON.parse(localStorage.getItem('tasks')) || [];
}

function renderTasks() {
  const list = document.getElementById('todo-list');
  if (!list) return; // Skip if no todo list on page
  list.innerHTML = '';
  const tasks = loadTasks();
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.textContent = task;
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.style.marginLeft = '10px';
    delBtn.addEventListener('click', () => {
      tasks.splice(index, 1);
      saveTasks(tasks);
      renderTasks();
    });
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

function setupTodo() {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  if (!form || !input) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const tasks = loadTasks();
    tasks.push(input.value.trim());
    saveTasks(tasks);
    input.value = '';
    renderTasks();
  });

  renderTasks();
}

// --- Product Listing Functions ---
function updateCartCount() {
  const cartCount = document.getElementById('cart-count');
  if (!cartCount) return;
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  cartCount.textContent = "Cart (" + cart.length + ")";
}

function addToCart(productId) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(productId);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert("Product added to cart!");
}

function renderProducts(products) {
  const productList = document.getElementById('productList');
  if (!productList) return;

  const categoryFilter = document.getElementById("categoryFilter");
  const priceFilter = document.getElementById("priceFilter");
  const sortFilter = document.getElementById("sortFilter");

  let filtered = [...products];

  const category = categoryFilter ? categoryFilter.value : 'all';
  const price = priceFilter ? priceFilter.value : 'all';
  const sort = sortFilter ? sortFilter.value : 'default';

  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  if (price !== "all") {
    const [min, max] = price.split("-").map(Number);
    filtered = filtered.filter(p => p.price >= min && p.price <= max);
  }

  if (sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === "rating-desc") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  productList.innerHTML = "";
  filtered.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>Category: ${product.category}</p>
      <p>Price: $${product.price.toFixed(2)}</p>
      <p>Rating: ${product.rating}</p>
      <button data-id="${product.id}">Add to Cart</button>
    `;
    productList.appendChild(card);
  });

  document.querySelectorAll("button[data-id]").forEach(button => {
    button.addEventListener("click", () => {
      const id = parseInt(button.getAttribute("data-id"));
      addToCart(id);
    });
  });
}

function setupProducts(products) {
  const categoryFilter = document.getElementById("categoryFilter");
  const priceFilter = document.getElementById("priceFilter");
  const sortFilter = document.getElementById("sortFilter");

  if (categoryFilter) categoryFilter.addEventListener("change", () => renderProducts(products));
  if (priceFilter) priceFilter.addEventListener("change", () => renderProducts(products));
  if (sortFilter) sortFilter.addEventListener("change", () => renderProducts(products));

  updateCartCount();
  renderProducts(products);
}

// --- Init ---
document.addEventListener("DOMContentLoaded", () => {
  // If To-Do elements exist, setup To-Do app
  if (document.getElementById('todo-form')) {
    setupTodo();
  }

  // If Product listing elements exist, setup product list
  if (document.getElementById('productList')) {
    // Products array here or import from elsewhere
    const products = [
      // (Insert your product list here, or load from JSON)
    ];
    setupProducts(products);
  }
});
