const display = document.getElementById("display");

/* SCROLL */
function scrollToSection() {
    document.getElementById("about")
        .scrollIntoView({ behavior: "smooth" });
}

/* IMAGE DATA (single source) */
const products = [
    { id: 1, name: "Party Dress", price: 5200, category: "party", img: "images/party1.jpg" },
    { id: 2, name: "Party Gown", price: 3500, category: "party", img: "images/party2.jpg" },

    { id: 3, name: "Casual Dress", price: 900, category: "casual", img: "images/casual1.jpg" },
    { id: 4, name: "Casual Outfit", price: 1100, category: "casual", img: "images/casual2.jpg" },

    { id: 5, name: "Traditional Wear", price: 4800, category: "traditional", img: "images/traditional1.jpg" },
    { id: 6, name: "Ethnic Dress", price: 2000, category: "traditional", img: "images/traditional2.jpg" }
];

const container = document.getElementById("product-container");

function filterProducts(category) {
    container.innerHTML = "";

    const filtered = products.filter(p => p.category === category);

    filtered.forEach(p => {
        container.innerHTML += `
        <div class="card">
          <img src="${p.img}" onclick="openZoom('${p.img}')">
          
          <h3>${p.name}</h3>
          <p>₹${p.price}</p>
      
          <div class="card-buttons">
            <button onclick="addToWishlist(${p.id})">❤️ Wishlist</button>
            <button onclick="orderNow(${p.id})">🛒 Order Now</button>
          

        </div>
      `;
    });
}

function addToWishlist(id) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (!wishlist.includes(id)) {
        wishlist.push(id);
        alert("Added to Wishlist ❤️");
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }
/* SHOW CATEGORY */
function showCategory(type, btn) {

    // Active button
    document.querySelectorAll(".cat-btn")
        .forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // Render cards
    display.innerHTML = images[type].map(img => `
        <div class="product-card">
            <img src="${img}">
            <span class="heart">🤍</span>
        </div>
    `).join("");

    // Heart toggle
    document.querySelectorAll(".heart").forEach(h => {
        h.onclick = () => {
            h.classList.toggle("active");
            h.textContent = h.classList.contains("active") ? "❤️" : "🤍";
        };
    });
}

/* CONTACT FORM */
document.getElementById("contactForm")
    .addEventListener("submit", e => {
        e.preventDefault();
        alert("Message sent successfully! 💖");
    });

/* SCROLL ANIMATION */
window.addEventListener("scroll", () => {
    document.querySelectorAll(".fade").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 50) {
            el.classList.add("show");
        }
    });
});

/* PAGE LOAD */
window.onload = () => {
    document.getElementById("loader").style.display = "none";
    document.querySelector(".cat-btn").click();
};
function openZoom(src) {
    document.getElementById("zoomModal").style.display = "block";
    document.getElementById("zoomImg").src = src;
}

function closeZoom() {
    document.getElementById("zoomModal").style.display = "none";
}
function orderNow(id) {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        let item = cart.find(p => p.id === id);

        if (item) {
            item.qty += 1;
        } else {
            const product = products.find(p => p.id === id);
            cart.push({ ...product, qty: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Added to Cart 🛒");
      }
function toggleWishlist(id, btn) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (wishlist.includes(id)) {
        // Remove from wishlist
        wishlist = wishlist.filter(item => item !== id);
        btn.innerHTML = "🤍 ";
    } else {
        // Add to wishlist
        wishlist.push(id);
        btn.innerHTML = "❤️";
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
      }
const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

