/*category: "men's clothing"
description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday"
id: 1
image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"
price: 109.95
rating: {rate: 3.9, count: 120}
title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops" */

let allProducts = [];

const loadProductData = async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    const json = await response.json();

    allProducts = json;
    lpData(json);
}
const lpData = (rAll) => {
    const pCards = document.getElementById("productCards")
    pCards.innerHTML = "";

    rAll.forEach(r => {
        const hCard = document.createElement('div');
        hCard.className = "w-full lg:w-[calc((100%-9%)/4)] md:w-[calc((100%-6%)/3)] min-w-0 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 rounded-2xl pb-2 mb-3";
        hCard.innerHTML = `
                <div>
                    <div class="flex items-center justify-center rounded-t-2xl h-70 p-3 bg-slate-200"><img
                            src="${r.image}" alt="" srcset=""
                            class="max-h-full max-w-full"></div>
                    <div class="flex items-center justify-between min-w-0">
                        <span
                            class="bg-indigo-200 text-indigo-800 font-bold rounded-3xl px-2 py-[0.5px] m-3 text-[11px] truncate">${r.category}</span>
                        <span class="m-3 text-[12px] truncate"><i
                                class="text-yellow-500 mr-1 fa-solid fa-star"></i>${r.rating.rate}(${r.rating.count})</span>
                    </div>
                    <p class="mx-3 truncate">${r.title}</p>
                    <h5 class="mx-3 font-bold text-lg">$${r.price}</h5>
                    <div class="flex m-3  gap-3">
                        <button class="btn btn-outline flex-1 rounded-xl truncate details-btn" data-id="${r.id}"><i class="fa-regular fa-eye"></i> Details</button>
                        <button class="flex-1 rounded-xl btn btn-primary truncate"><i class="fa-solid fa-cart-shopping"></i> Add</button>
                    </div>
                </div>
            `;
        hCard.querySelector(".details-btn").addEventListener("click", (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            showDetails(id);
        });
        pCards.append(hCard)
    });
}

const showDetails = (id) => {
    const r = allProducts.find(p => p.id === id);
    document.getElementById("modalImage").src = r.image;
    document.getElementById('modalCategory').innerText = r.category;
    document.getElementById("modalTitle").innerText = r.title;
    document.getElementById('modalDescription').innerText = r.description;
    document.getElementById("modalPrice").innerText = '$' + r.price;
    document.getElementById("modalRatingRate").innerText = r.rating.rate;
    document.getElementById("modalRatingCount").innerText = r.rating.count;
    document.getElementById("productModal").showModal();
};

// Catagory------------------
const electronics=async()=>{
    const response = await fetch('https://fakestoreapi.com/products/category/electronics');
    const json = await response.json();
    eData(json);
}
const eData = (rAll) => {
    const pCards = document.getElementById("productCards")
    pCards.innerHTML = "";

    rAll.forEach(r => {
        const hCard = document.createElement('div');
        hCard.className = "w-full lg:w-[calc((100%-9%)/4)] md:w-[calc((100%-6%)/3)] min-w-0 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 rounded-2xl pb-2 mb-3";
        hCard.innerHTML = `
                <div>
                    <div class="flex items-center justify-center rounded-t-2xl h-70 p-3 bg-slate-200"><img
                            src="${r.image}" alt="" srcset=""
                            class="max-h-full max-w-full"></div>
                    <div class="flex items-center justify-between min-w-0">
                        <span
                            class="bg-indigo-200 text-indigo-800 font-bold rounded-3xl px-2 py-[0.5px] m-3 text-[11px] truncate">${r.category}</span>
                        <span class="m-3 text-[12px] truncate"><i
                                class="text-yellow-500 mr-1 fa-solid fa-star"></i>${r.rating.rate}(${r.rating.count})</span>
                    </div>
                    <p class="mx-3 truncate">${r.title}</p>
                    <h5 class="mx-3 font-bold text-lg">$${r.price}</h5>
                    <div class="flex m-3  gap-3">
                        <button class="btn btn-outline flex-1 rounded-xl truncate details-btn" data-id="${r.id}"><i class="fa-regular fa-eye"></i> Details</button>
                        <button class="flex-1 rounded-xl btn btn-primary truncate"><i class="fa-solid fa-cart-shopping"></i> Add</button>
                    </div>
                </div>
            `;
        hCard.querySelector(".details-btn").addEventListener("click", (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            showDetails(id);
        });
        pCards.append(hCard)
    });
}

const jewelery=async()=>{
    const response = await fetch('https://fakestoreapi.com/products/category/jewelery');
    const json = await response.json();
    jData(json);
}
const jData = (rAll) => {
    const pCards = document.getElementById("productCards")
    pCards.innerHTML = "";

    rAll.forEach(r => {
        const hCard = document.createElement('div');
        hCard.className = "w-full lg:w-[calc((100%-9%)/4)] md:w-[calc((100%-6%)/3)] min-w-0 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 rounded-2xl pb-2 mb-3";
        hCard.innerHTML = `
                <div>
                    <div class="flex items-center justify-center rounded-t-2xl h-70 p-3 bg-slate-200"><img
                            src="${r.image}" alt="" srcset=""
                            class="max-h-full max-w-full"></div>
                    <div class="flex items-center justify-between min-w-0">
                        <span
                            class="bg-indigo-200 text-indigo-800 font-bold rounded-3xl px-2 py-[0.5px] m-3 text-[11px] truncate">${r.category}</span>
                        <span class="m-3 text-[12px] truncate"><i
                                class="text-yellow-500 mr-1 fa-solid fa-star"></i>${r.rating.rate}(${r.rating.count})</span>
                    </div>
                    <p class="mx-3 truncate">${r.title}</p>
                    <h5 class="mx-3 font-bold text-lg">$${r.price}</h5>
                    <div class="flex m-3  gap-3">
                        <button class="btn btn-outline flex-1 rounded-xl truncate details-btn" data-id="${r.id}"><i class="fa-regular fa-eye"></i> Details</button>
                        <button class="flex-1 rounded-xl btn btn-primary truncate"><i class="fa-solid fa-cart-shopping"></i> Add</button>
                    </div>
                </div>
            `;
        hCard.querySelector(".details-btn").addEventListener("click", (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            showDetails(id);
        });
        pCards.append(hCard)
    });
}

const men=async()=>{
    const response = await fetch("https://fakestoreapi.com/products/category/men's clothing");
    const json = await response.json();
    mData(json);
}
const mData = (rAll) => {
    const pCards = document.getElementById("productCards")
    pCards.innerHTML = "";

    rAll.forEach(r => {
        const hCard = document.createElement('div');
        hCard.className = "w-full lg:w-[calc((100%-9%)/4)] md:w-[calc((100%-6%)/3)] min-w-0 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 rounded-2xl pb-2 mb-3";
        hCard.innerHTML = `
                <div>
                    <div class="flex items-center justify-center rounded-t-2xl h-70 p-3 bg-slate-200"><img
                            src="${r.image}" alt="" srcset=""
                            class="max-h-full max-w-full"></div>
                    <div class="flex items-center justify-between min-w-0">
                        <span
                            class="bg-indigo-200 text-indigo-800 font-bold rounded-3xl px-2 py-[0.5px] m-3 text-[11px] truncate">${r.category}</span>
                        <span class="m-3 text-[12px] truncate"><i
                                class="text-yellow-500 mr-1 fa-solid fa-star"></i>${r.rating.rate}(${r.rating.count})</span>
                    </div>
                    <p class="mx-3 truncate">${r.title}</p>
                    <h5 class="mx-3 font-bold text-lg">$${r.price}</h5>
                    <div class="flex m-3  gap-3">
                        <button class="btn btn-outline flex-1 rounded-xl truncate details-btn" data-id="${r.id}"><i class="fa-regular fa-eye"></i> Details</button>
                        <button class="flex-1 rounded-xl btn btn-primary truncate"><i class="fa-solid fa-cart-shopping"></i> Add</button>
                    </div>
                </div>
            `;
        hCard.querySelector(".details-btn").addEventListener("click", (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            showDetails(id);
        });
        pCards.append(hCard)
    });
}

const women=async()=>{
    const response = await fetch("https://fakestoreapi.com/products/category/women's clothing");
    const json = await response.json();
    wData(json);
}
const wData = (rAll) => {
    const pCards = document.getElementById("productCards")
    pCards.innerHTML = "";

    rAll.forEach(r => {
        const hCard = document.createElement('div');
        hCard.className = "w-full lg:w-[calc((100%-9%)/4)] md:w-[calc((100%-6%)/3)] min-w-0 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 rounded-2xl pb-2 mb-3";
        hCard.innerHTML = `
                <div>
                    <div class="flex items-center justify-center rounded-t-2xl h-70 p-3 bg-slate-200"><img
                            src="${r.image}" alt="" srcset=""
                            class="max-h-full max-w-full"></div>
                    <div class="flex items-center justify-between min-w-0">
                        <span
                            class="bg-indigo-200 text-indigo-800 font-bold rounded-3xl px-2 py-[0.5px] m-3 text-[11px] truncate">${r.category}</span>
                        <span class="m-3 text-[12px] truncate"><i
                                class="text-yellow-500 mr-1 fa-solid fa-star"></i>${r.rating.rate}(${r.rating.count})</span>
                    </div>
                    <p class="mx-3 truncate">${r.title}</p>
                    <h5 class="mx-3 font-bold text-lg">$${r.price}</h5>
                    <div class="flex m-3  gap-3">
                        <button class="btn btn-outline flex-1 rounded-xl truncate details-btn" data-id="${r.id}"><i class="fa-regular fa-eye"></i> Details</button>
                        <button class="flex-1 rounded-xl btn btn-primary truncate"><i class="fa-solid fa-cart-shopping"></i> Add</button>
                    </div>
                </div>
            `;
        hCard.querySelector(".details-btn").addEventListener("click", (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            showDetails(id);
        });
        pCards.append(hCard)
    });
}


loadProductData();