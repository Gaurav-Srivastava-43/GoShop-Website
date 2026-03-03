document.addEventListener("DOMContentLoaded",()=>{
    //local storage management & initialization
    let loginMode = "Purchaser";
    let htmlProdList = document.getElementById("product-list");
    let loginBtn = document.getElementById("login-btn");
    let searchBtn = document.getElementById("search-btn");
    let addItemBtn = document.getElementById("add-product-btn");
    let addToCartBtns = document.getElementsByClassName("add-to-cart-btn");
    let deleteItemBtns = document.getElementsByClassName("delete-product-btn");
    let productList = JSON.parse(localStorage.getItem("Products")) ||[];
    //Displaying Available Products
    function renderProduct(product){
        let prodContainer = document.createElement("div");
        prodContainer.innerHTML = 
        `<span class="product-name font-bold">${product.productName}</span>
        <span class="product-desc">${product.productDesc}</span>
        <span class="product-price p-1 text-center font-bold bg-amber-50/25 rounded-2xl">$${product.productPrice}</span>
        <button class="add-to-cart-btn cart-btn-styles ${loginMode=="Purchaser"?"":"hidden"}">ADD TO CART</button>
        <button class="delete-product-btn delete-btn-styles ${loginMode=="Purchaser"?"hidden":""}">DELETE PRODUCT</button>`;
        prodContainer.setAttribute("class","item-container item-container-styles");
        htmlProdList.append(prodContainer);
        let addToCartBtn = prodContainer.childNodes[6];
        let deleteProductBtn = prodContainer.childNodes[8];
        //console.log(prodContainer.childNodes);
        addToCartBtn.addEventListener("click",()=>{addToCart(product);});
        deleteProductBtn.addEventListener("click",()=>{deleteProduct(product,prodContainer);});
    }
    productList.forEach(product => {
        renderProduct(product);
    });

    //login functionality
    ////As Purchaser or As Seller
    loginBtn.addEventListener("click",login);
    function login(){
        if (loginMode==="Purchaser"){
            //switch from purchaser to seller
            loginMode="Seller";
            loginBtn.innerHTML="Login As Purchaser";
            addItemBtn.classList.remove("hidden");
            [...addToCartBtns].forEach(btn => {btn.classList.add("hidden")});
            [...deleteItemBtns].forEach(btn => {btn.classList.remove("hidden")});
            alert("You logged in as a Seller");
        }
        else{
            //switch from seller to purchaser
            loginMode="Purchaser";
            loginBtn.innerHTML="Login As Seller";
            addItemBtn.classList.add("hidden");
            [...addToCartBtns].forEach(btn => {btn.classList.remove("hidden")});
            [...deleteItemBtns].forEach(btn => {btn.classList.add("hidden")});
            alert("You logged in as a Purchaser");
            saveProducts();
        }
    }
    
    //Search functionality : filter available products
    searchBtn.addEventListener("click",search)
    function search(){
        let searchString = document.getElementById("search-string").value.trim();
        if (searchString){
            htmlProdList.innerHTML="";
            let filteredProductList = productList.filter(product=>product.productName.toLowerCase().includes(searchString.toLowerCase()));
            filteredProductList.forEach(product => {renderProduct(product)});
            //alert(filteredProductList[0].productName);
        }
    }

    //Add product functionality
    addItemBtn.addEventListener("click",addProduct)
    function addProduct(){
        let prodName = prompt("Enter Product Name:");
        let prodDesc = prompt("Enter Product Description:");
        let prodPrice = parseFloat(prompt("Enter Product Price:"));
        let approval = confirm("Do you want to add this Product?");
        if (!approval){
            return;
        }
        let product= 
        {
            productId:Date.now(),
            productName:prodName,
            productDesc:prodDesc,
            productPrice:prodPrice,
            inCart:false,
            quantityInCart:0,
            quantityInStock:30
        };
        productList.push(product);
        renderProduct(product);
        console.log(productList);
        saveProducts();
    }
    //Delete Product Functionality
    function deleteProduct(product,prodContainer) {
        //console.log(product);
        //console.log(prodContainer);
        htmlProdList.removeChild(prodContainer);
        productList = productList.filter((item)=>(item.productId!==product.productId));
        saveProducts();  
    }
    //Edit Product Functionality
    //Add to cart functionality & changes on cart page
    function addToCart(product) {
        //console.log(product);
        if(product.inCart){
            alert("Already in Cart!! Go to Cart Page to increase Quantity of the product..");
            return;
        }
        product.inCart=true; 
        product.quantityInCart=1;
        product.quantityInStock-=1;
        saveProducts();
        alert(`${product.productName} added to your cart`);
    }
    function saveProducts(){
        localStorage.setItem("Products",JSON.stringify(productList));
    }
});