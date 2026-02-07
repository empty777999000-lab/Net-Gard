/* =========================================
   SITE CONFIGURATION & ADMIN LOADER
   ========================================= */
let siteConfig = {
    // Default Values (যদি অ্যাডমিন প্যানেলে কিছু সেট না থাকে)
    usdtWallet: "0xf739f7c81855f58623efb75c9874871362122aef",
    usdcWallet: "0xf739f7c81855f58623efb75c9874871362122aef", 
    products: [
        { 
            id: "p1",
            title: "Starter Residential", 
            price: 5, 
            features: ["USA/UK/EU IPs", "Fresh IP Guarantee", "99.9% Success Rate", "Best for Swagbucks"] 
        },
        { 
            id: "p2",
            title: "Pro Dedicated IP", 
            price: 10, 
            features: ["Private Single IP", "Unlimited Bandwidth", "1 Gbps Port Speed", "Dedicated Support"] 
        },
        { 
            id: "p3",
            title: "Private VPS RDP", 
            price: 25, 
            features: ["4GB RAM / 2 vCPU", "Windows Server 2022", "Full Admin Access", "USA IP Included"] 
        },
        { 
            id: "p4",
            title: "Lifetime Survey Expert", 
            price: 50, 
            isLifetime: true, 
            features: ["One Time Payment", "Never Expires", "Undetectable ISP", "High Speed Priority", "Refund Guarantee"] 
        }
    ]
};

document.addEventListener("DOMContentLoaded", () => {
    loadAdminSettings(); // এই ফাংশনটি অ্যাডমিন প্যানেলের ডাটা লোড করবে
    renderSite();
});

/* =========================================
   LOAD SETTINGS FROM ADMIN PANEL
   ========================================= */
function loadAdminSettings() {
    // Wallet Addresses
    if(localStorage.getItem("usdtWallet")) siteConfig.usdtWallet = localStorage.getItem("usdtWallet");
    if(localStorage.getItem("usdcWallet")) siteConfig.usdcWallet = localStorage.getItem("usdcWallet");

    // Product Prices
    if(localStorage.getItem("p1")) siteConfig.products[0].price = localStorage.getItem("p1");
    if(localStorage.getItem("p2")) siteConfig.products[1].price = localStorage.getItem("p2");
    if(localStorage.getItem("p3")) siteConfig.products[2].price = localStorage.getItem("p3");
    if(localStorage.getItem("p4")) siteConfig.products[3].price = localStorage.getItem("p4");
}

/* =========================================
   RENDER FUNCTIONS
   ========================================= */
function renderSite() {
    const list = document.getElementById("product-list");
    list.innerHTML = "";

    siteConfig.products.forEach(p => {
        let fHTML = p.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('');
        
        let extraClass = p.isLifetime ? "lifetime-card" : "";
        let badgeHTML = p.isLifetime ? `<div class="lifetime-badge">POPULAR</div>` : "";
        let priceTag = p.isLifetime ? `$${p.price}<span>/life</span>` : `$${p.price}<span>/mo</span>`;

        list.innerHTML += `
            <div class="card ${extraClass}">
                ${badgeHTML}
                <h3>${p.title}</h3>
                <div class="price">${priceTag}</div>
                <ul class="features">${fHTML}</ul>
                <button class="btn-buy" onclick="openPayment('${p.title}', ${p.price})">Order Now</button>
            </div>
        `;
    });
}

/* =========================================
   MODAL LOGIC
   ========================================= */
let currentOrder = { title: "", price: 0 };

function openPayment(title, price) {
    currentOrder = { title, price };
    document.getElementById("m-title").innerText = title;
    
    // Reset View
    document.getElementById("pay-usdt").checked = true;
    updateCurrency();
    
    document.getElementById("orderForm").style.display = "block";
    document.getElementById("successMsg").style.display = "none";
    document.getElementById("paymentModal").style.display = "flex";
}

function updateCurrency() {
    const isUSDT = document.getElementById("pay-usdt").checked;
    const walletInput = document.getElementById("wallet-addr");
    const walletLabel = document.getElementById("wallet-label");
    const priceLabel = document.getElementById("m-price");

    if (isUSDT) {
        walletInput.value = siteConfig.usdtWallet;
        walletLabel.innerText = "Deposit USDT (BEP20)";
        priceLabel.innerText = currentOrder.price + " USDT";
    } else {
        walletInput.value = siteConfig.usdcWallet;
        walletLabel.innerText = "Deposit USDC (BEP20)";
        priceLabel.innerText = currentOrder.price + " USDC";
    }
}

function closeModal() {
    document.getElementById("paymentModal").style.display = "none";
}

function copyAddr() {
    const input = document.getElementById("wallet-addr");
    input.select();
    document.execCommand("copy");
    alert("Address Copied!");
}

/* =========================================
   ORDER HANDLING (INTERNAL)
   ========================================= */
function handleOrder(e) {
    e.preventDefault(); 
    
    const btn = document.getElementById("submitBtn");
    const email = document.getElementById("u-email").value;
    const trx = document.getElementById("u-trx").value;

    if(!email || !trx) {
        alert("Please fill in all details");
        return;
    }

    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying...';
    btn.disabled = true;

    // Simulate Processing
    setTimeout(() => {
        document.getElementById("orderForm").style.display = "none";
        document.getElementById("successMsg").style.display = "block";
        btn.innerHTML = "Submit Order";
        btn.disabled = false;
        document.getElementById("orderForm").reset();
    }, 2000); 
}

// Close on outside click
window.onclick = (e) => {
    if(e.target == document.getElementById("paymentModal")) closeModal();
}