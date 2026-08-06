
// localStorage.setItem("first car" , "BMW" );

// console.log(localStorage.getItem("first car"));

// localStorage.setItem("student1" , "youssef" );

// localStorage.removeItem("student1")

// localStorage.clear()
// ////////////////////////////////////////////////////////////////////////////////

let userinfo = document.querySelector("#user-info")

let userData = document.querySelector("#user")

let links = document.querySelector("#links")

if (localStorage.getItem("username")){
    links.remove()
    userinfo.style.display = "flex"
    userData.innerHTML = localStorage.getItem("username")
}
let logOutBtn =  document.querySelector("#logout")
logOutBtn.addEventListener("click",function(){
    localStorage.clear();
    setTimeout(() => {
        window.location = "login.html";
    } , 1500)
})
// ///////////////////////////////////////////////////////////////////////////////
let Allproducts = document.querySelector(".products")
let products = [
    {
        id : 1,
        title : "Honer400pro",
        color : "black",
        imageUrl : "img/Honer400pro.webp",
    },
    {
        id : 2,
        title : "Apple Watch Series 9",
        color : "blue",
        imageUrl : "img/Apple Watch Series 9 .jpg",
    },
    {
        id : 3,
        title : "Dell Notebook",
        color : "red",
        imageUrl : "img/Dell Notebook.jpg",
    },
    {
        id : 4,
        title : "samsung galaxy buds 3 pro",
        color : "yellow",
        imageUrl : "img/samsung galaxy buds 3 pro.webp",
    },
    {
        id : 5,
        title : "iphone 15 pro max",
        color : "white",
        imageUrl : "img/iphone 15 pro max.jpg",
    },
    {
        id : 6,
        title : "iphone 14 pro max",
        color : "white",
        imageUrl : "img/iphone 14 pro max.webp",
    }
]
function drawItems() {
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
                    <button class="Add-to-cart" onclick="addtocart(${item.id})">Add to cart</button>
                    <i class="fa-regular fa-heart fav"></i>
                </div>
            </div>
        `;
    });
    Allproducts.innerHTML = y;
}
drawItems ()

let cartprounductsdiv = document.querySelector(".carts-products div")
let badge = document.querySelector(".badge")

// let addedItem = [];
let addedItem = localStorage.getItem("productsInCrat") ? JSON.parse(localStorage.getItem("productsInCrat")) : [];

if(addedItem){
    addedItem.map(item => {
        cartprounductsdiv.innerHTML += `<p>${item.title}</p>`;
        badge.style.display = "block";
        badge.innerHTML = addedItem.length
    })
}

    if(localStorage.getItem=("username")){
        function addtocart(id){
    let choosenitem = products.find((item) => item.id ===id);
    cartprounductsdiv.innerHTML += `<p>${choosenitem.title}</p>`;

    addedItem = [...addedItem , choosenitem]
    localStorage.setItem("productsInCrat" , JSON.stringify(addedItem))

    let cartproductsLength = document.querySelectorAll(".carts-products div P")
    badge.style.display = "block";
    badge.innerHTML =  cartproductsLength.length;
}
    }else{
        window.location = "login.html"
    }

// ////////////////////////////////////////////////////////////////////////
let shoppingcartIcon = document.querySelector(".shopping-cart")
let cartsproducts = document.querySelector(".carts-products")
shoppingcartIcon.addEventListener("click",opencart)
function opencart(){
    if(shoppingcartIcon.innerHTML != ""){
        if (cartsproducts.style.display=="block"){
            cartsproducts.style.display="none"
        }else{
            cartsproducts.style.display="block"
        }
    }
}




