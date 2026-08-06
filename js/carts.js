let productsInCrat = localStorage.getItem("productsInCrat")
let Allproducts = document.querySelector(".products")

if(productsInCrat){
    let item = JSON.parse(productsInCrat);
    drawCartProducts(item)
}
function drawCartProducts(products){
    let y = products.map((item) => {
        return `
            <div class="products-item">
                <img class="products-item-img" src="${item.imageUrl}" alt="">
                <div class="products-item-desc">
                    <h2>${item.title}</h2>
                    <p>this New2026</p>
                    <span>${item.color}</span>
                </div>
                <div class="poducts-item-action">
                    <button class="Add-to-cart" onclick="removeformcart(${item.id})">Remove form cart</button>
                </div>
            </div>
        `;
    });
    Allproducts.innerHTML = y.join("");
}

function removeformcart(id) {

    let products = JSON.parse(localStorage.getItem("productsInCrat")) || [];

    let index = products.findIndex((item) => item.id === id);

    if (index !== -1) {
        products.splice(index, 1); // يحذف أول نسخة فقط
    }

    localStorage.setItem("productsInCrat", JSON.stringify(products));

    drawCartProducts(products);
}