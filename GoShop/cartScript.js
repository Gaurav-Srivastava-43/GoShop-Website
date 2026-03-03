document.addEventListener("DOMContentLoaded",()=>{
    let cartItemsTable = document.getElementById("cart-items-table");
    let checkoutBtn = document.getElementById("checkout-btn");
    let checkoutSubtotal = document.getElementById("checkout-subtotal");
    let checkoutDelivery = document.getElementById("checkout-delivery");
    let checkoutTotal = document.getElementById("checkout-total");
    let deliveryType = document.getElementById("delivery-type");
    let deliveryChargesList = {"Standard":0,"Two-Day":2,"One-Day":3}
    let productList = Array.from(JSON.parse(localStorage.getItem("Products")));
    let cartList = productList.filter((item)=>(item.inCart));
    //console.log(cartList);

    //// CART SECTION

    //render cart items
    function renderItem(item) {
        let itemRow = document.createElement("tr");
        itemRow.setAttribute("class","p-2 bg-[#685aff]/25");
        itemRow.innerHTML=
        `<td class="p-2">${item.productName}</td>
        <td class="p-2">
            <button class="minus-quantity-btn h-[1.5em] w-[1.5em] font-bold bg-[#685aff]/50 rounded-full">-</button>
            <span class="quantity-display">${item.quantityInCart}</span>
            <button class="add-quantity-btn h-[1.5em] w-[1.5em] font-bold bg-[#685aff]/50 rounded-full">+</button>
        </td>
        <td class="p-2">$${item.productPrice}</td>
        <td class="total-display p-2">$${item.quantityInCart*item.productPrice}</td>
        <td>
            <button class="remove-from-cart-btn h-[1.5em] w-[1.5em] font-bold bg-[#685aff]/50 rounded-full">X</button>
        </td>`;
        let quantityDisplay = itemRow.getElementsByClassName("quantity-display")[0];
        let totalDisplay = itemRow.getElementsByClassName("total-display")[0];
        let addQuantityBtn=itemRow.getElementsByClassName("add-quantity-btn")[0].addEventListener("click",(e)=>{
            e.stopPropagation();
            //call function with item.quantityInCart & quantity-display span element
            increaseQuantity(item,quantityDisplay,totalDisplay);
        });
        let minusQuantityBtn=itemRow.getElementsByClassName("minus-quantity-btn")[0].addEventListener("click",(e)=>{
            e.stopPropagation();
            //call function with item.quantityInCart & quantity-display span element    
            decreaseQuantity(item,quantityDisplay,totalDisplay);
        });
        let removeFromCartBtn = itemRow.getElementsByClassName("remove-from-cart-btn")[0].addEventListener("click",(e)=>{
            e.stopPropagation();
            //call function
            removeFromCart(item,itemRow);
        })
        cartItemsTable.appendChild(itemRow);
    }
    cartList.forEach((item)=>{renderItem(item);});
    //Intialising the bill summary section
    modifyCheckout();

    //Increase & Decrease Quantity
    function increaseQuantity(item,quantityDisplay,totalDisplay){
        if(item.quantityInStock===0){
            alert("Max. Quantity Achieved!!");
            return;
        }
        item.quantityInCart+=1;
        item.quantityInStock-=1;
        quantityDisplay.innerHTML = item.quantityInCart;
        totalDisplay.innerHTML = `$${item.quantityInCart*item.productPrice}`;
        modifyCheckout();
        saveProducts();
    }
    function decreaseQuantity(item,quantityDisplay,totalDisplay){
        if(item.quantityInCart===1){
            alert("Min. Quantity Achieved!!");
            return;
        }
        item.quantityInCart-=1;
        item.quantityInStock+=1;
        quantityDisplay.innerHTML = item.quantityInCart;
        totalDisplay.innerHTML = `$${item.quantityInCart*item.productPrice}`;
        modifyCheckout();
        saveProducts();
    }
    //Delete Item
    function removeFromCart(item,itemRow){
        item.quantityInStock+=item.quantityInCart;
        item.quantityInCart=0;
        item.inCart=false;
        cartItemsTable.removeChild(itemRow);
        modifyCheckout();
        saveProducts();
    }

    //// BILL SUMMARY SECTION
    deliveryType.addEventListener("change",modifyCheckout);
    checkoutBtn.addEventListener("click",()=>{
        checkout(checkoutTotal);
    });

    //Changes in Checkout
    function modifyCheckout(){
        let subTotal = 0;
        let deliverySelect = deliveryType.value;
        let deliveryCharges = deliveryChargesList[deliverySelect];
        console.log(deliveryCharges);
        for (let i= 0; i<cartList.length; i++ ){
            subTotal += cartList[i].productPrice * cartList[i].quantityInCart;
        }
        checkoutSubtotal.innerHTML=`$${subTotal}`;
        checkoutDelivery.innerHTML=`$${deliveryCharges}`;
        checkoutTotal.innerHTML=`$${subTotal+deliveryCharges}`;  
    }
    //Checkout for Delivery
    function checkout(checkoutTotal){
        alert(`CHECKED OUT YOUR CART WITH TOTAL BILL \n${checkoutTotal.innerHTML}`);
    }

    //COMMON UTILITY

    //Save Products
    function saveProducts(){
        let updatesMap = new Map();
        cartList.forEach(item=>{
            updatesMap.set(item.productId,item);
        });
        let updatedList = productList.map(product=>{
            const update = updatesMap.get(product.productId);
            if(update){
                return update;
            }
            return product;
        });
        localStorage.setItem("Products",JSON.stringify(updatedList));
    }
});