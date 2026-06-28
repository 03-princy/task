let cart = JSON.parse(localStorage.getItem("cart")) || [];

let container = document.getElementById("cartContainer");

let subtotal = document.getElementById("subtotal");

let total = document.getElementById("total");

let sum = 0;

cart.forEach((item,index)=>{

    let price = Math.ceil(item.price)*95;

    sum += price;

    let div = document.createElement("div");

    div.className="cart-item";

    div.innerHTML=`

    <img src="${item.thumbnail}">

    <div class="cart-details">

    <h2>${item.title}</h2>

    <p>${item.description}</p>

    <div class="price">₹${price}</div>

    </div>

    <button class="remove-btn">Remove</button>

    `;

    div.querySelector(".remove-btn").onclick=()=>{

        cart.splice(index,1);

        localStorage.setItem("cart",JSON.stringify(cart));

        location.reload();

    }

    container.append(div);

});

subtotal.innerHTML="₹"+sum;

total.innerHTML="₹"+sum;