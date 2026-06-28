let main = document.querySelector("main")
function updateCartCount(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartLink = document.getElementById("cartLink");

    if(cartLink){
        cartLink.innerText = `🛒 Cart (${cart.length})`;
    }

}

updateCartCount();
let params = new URLSearchParams(window.location.search);
let id = params.get("id")
console.log(id)
url = `https://dummyjson.com/products/${id}`
fetch(url)
  .then((res) => {
    return res.json()
  })
  .then((data) => {
    console.log(data)
    // let picture=document.createElement("div")
    let details = document.createElement("div")
    let innerbox = document.createElement("div")
    let image = document.createElement("img")
    let title = document.createElement("h1")
    let description = document.createElement("h4")
    let ratings = document.createElement("p")

    title.style.textDecoration = "underline"
    innerbox.classList.add("innerbox")
    details.classList.add("innerboxdetail")
    image.classList.add("innerimage")

    image.src = data.thumbnail

    title.innerHTML = data.title
    title.style.marginBottom = "30px"

    description.innerHTML = data.description


    let rating = Math.round(data.rating);
    let stars = ""
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars += "★"
      }
      else {
        stars += "☆"
      }
    }
    ratings.innerHTML = `${data.rating} ${stars}`

    let discountpercentage = document.createElement("p")
    let discount = Math.floor(data.discountPercentage)
    discountpercentage.innerHTML = `-${discount}%`
    discountpercentage.style.color = "crimson"
    discountpercentage.style.fontSize = "30px"

    let price = document.createElement("h2")
    let roundprice = Math.ceil(data.price) * 95
    discountprice = (roundprice - (((roundprice) / 100) * discount))
    price.innerHTML = `₹${discountprice}`
    let originalprice = document.createElement("p")
    originalprice.style.textDecoration = "line-through"
    originalprice.innerHTML = `₹${roundprice}`
    let buy = document.createElement("button")
    buy.innerHTML = "Buy Now"
    let cart = document.createElement("button");
    cart.innerHTML = "Add to Cart";

    cart.onclick = () => {

    let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

    cartItems.push(data);

    localStorage.setItem("cart", JSON.stringify(cartItems));

    updateCartCount();

    alert(`✅ Product Added Successfully!\n🛒 Cart Items: ${cartItems.length}`);

    };

    let discountdiv = document.createElement("div")
    discountdiv.append(discountpercentage, price)
    discountdiv.classList.add("discountdiv")
    let buydiv = document.createElement("div")
    buydiv.append(buy, cart)
    buydiv.classList.add("buydiv")
    details.append(title, description, ratings, discountdiv, originalprice, buydiv)
    innerbox.append(image, details)
    main.append(innerbox)
  })



