let main = document.querySelector("main")
function updateCartCount(){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartLink = document.getElementById("cartLink");

    if(cartLink){
        cartLink.innerText = `🛒 Cart (${cart.length})`;
    }

}
updateCartCount();
url = "https://dummyjson.com/products?limit=0"
fetch(url)
.then((res)=>{
  return res.json()
})
.then((data)=>{
  console.log(data)
  let dataset=[...data.products]
  dataset.map((el)=>{
    console.log(el)
    let h1=document.createElement("h1")
    h1.innerHTML=el.title
    // let details=document.createElement("a ")
    
    let outer=document.createElement("div")
    outer.onclick=()=>{
      window.location.href=`product1.html?id=${el.id}`
      console.log(el.id)
    }
  
    
    outer.classList.add("outerdiv")
    let img=document.createElement("img")
   
    let description = document.createElement("p")
    let price = document.createElement("h3")
    let addcart=document.createElement("button")
    let category=document.createElement("h3")
    let paycart=document.createElement("div")
    paycart.classList.add("paycart")
    category.style.color="crimson"
    addcart.style.borderRadius="10px"
     addcart.style.padding="10px"
    addcart.innerHTML = "Add to Cart";

    addcart.onclick = (e)=>{

    e.stopPropagation();

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(el);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(`✅ Product Added\nCart Items: ${cart.length}`);

    }
    category.innerHTML=`Category: ${el.category}`
    price.innerHTML=`₹${Math.ceil(el.price)*95}`
    description.innerHTML=el.description
    img.src=el.thumbnail
    // let details=document.createElement("a ")

    paycart.append(price,addcart)
    // details.append()
    outer.append(img,h1,category,description,paycart)
    main.append(outer)

  })
})
.catch((err)=>{
  console.log(err)
})

