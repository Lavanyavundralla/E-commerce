function  cartSection() {
    var cartsection=document.querySelector(".cartpage");
    if(cartsection.style.display=="block")
    {
        cartsection.style.display="none";
    }
    else{
        cartsection.style.display="block";
    }
    
}

function showSidenav(){
    var sidenav=document.querySelector(".sidenav")
    var productsec=document.querySelector(".products")
    if(sidenav.style.left=="0%")
    {
        sidenav.style.left="-100%";
        productsec.style.width="100%";

    }
    else
    {
        sidenav.style.left="0%";
        productsec.style.width="80%";
    }
}

function showProductsec(x)
{
    var productsecele=document.querySelectorAll(".product_section")
    var addspage=document.querySelector(".adds_page")
    var n=Number(x)
    for(var i=0;i<productsecele.length;i++)
    {
        if(i==n)
        {
            productsecele[i].style.display="block";
            addspage.style.display="none";
        }
        else
        {
            productsecele[i].style.display="none";
            addspage.style.display="none";

        }
    }
}

function Homepage()
{
    var productsecele=document.querySelectorAll(".product_section")
    var addspage=document.querySelector(".adds_page")
    var sidenav=document.querySelector(".sidenav")
    var productsec=document.querySelector(".products")
    addspage.style.display="block";
    for(var i=0;i<productsecele.length;i++)
    {
        productsecele[i].style.display="none";
    }
    sidenav.style.left="-100%";
    productsec.style.width="100%";

}

// add item to cart

var addtocartbtns=document.querySelectorAll('.item_btn')
var cartpagesec=document.querySelector('.cartpage_items')
var totalamount_sec=document.querySelector('.total_amount')
var cart_count=document.querySelector('.cartcount')
var totalamount=0
var count=0

addtocartbtns.forEach(addtocartbtn=>{
    addtocartbtn.addEventListener("click",()=>{
        var Productparent=addtocartbtn.parentNode
        var product={
            img:Productparent.querySelector('.item_img').getAttribute('src'),
            title:Productparent.querySelector('.item_name').innerText,
            price:Productparent.querySelector('.item_price').innerText,
            qunty:1
        }
        addtocartbtn.value="In-Cart"
        addtocartbtn.style.opacity=0.5
        addtocartbtn.style.cursor="not-allowed"
        addtocartbtn.disabled=true
        totalamount+=Number(product.price)
        totalamount_sec.innerHTML=totalamount
        count++
        cart_count.innerHTML=count
        cartpagesec.innerHTML+=`
        <div class="cartitem_section">
            <div>
            <img src="${product.img}" class="cartitem_img">
            </div>
            <div>
            <h4 class="cartitem_name">${product.title}</h4>
            </div>
            <div>
            <h4 class="cartitem_price">${product.price}</h4>
            </div>
            <div>
            <button class="cartitem_decr">-</button>
            <span class="cartitem_qnty">${product.qunty}</span>
            <button class="cartitem_incr">+</button>
            </div>
              <div>
              <h4 class="cartitem_totalprice">${product.price}</h4>
            </div>
              <div>
              <button class="cartitem_remove"> X </button>
            </div>
        </div>
        `
        // In a Cart

        var cartitemsec=document.querySelectorAll('.cartitem_section')
        cartitemsec.forEach(cartitem=>{

            var incrbtn=cartitem.querySelector('.cartitem_incr')
            var decrbtn=cartitem.querySelector('.cartitem_decr')
            var removebtn=cartitem.querySelector('.cartitem_remove')
            var cartitemprice=cartitem.querySelector('.cartitem_price').innerText
            var cartitemToatl=cartitem.querySelector('.cartitem_totalprice')
            var cartitemqnty=cartitem.querySelector('.cartitem_qnty').innerText
// Increment qunty in cart

            incrbtn.addEventListener("click",()=>{
                ++cartitemqnty
                cartitem.querySelector('.cartitem_qnty').innerText=cartitemqnty
                cartitemToatl.innerHTML=Number(cartitemprice)*cartitemqnty
                totalamount+=Number(cartitemprice)
                totalamount_sec.innerHTML=totalamount
            }) //end incr

// Decrement qunty in cart
                decrbtn.addEventListener("click",()=>{
                   
                    if(cartitemqnty>1)
                    {
                        --cartitemqnty
                        cartitem.querySelector('.cartitem_qnty').innerText=cartitemqnty
                       cartitemToatl.innerHTML=Number(cartitemprice)*cartitemqnty
                       totalamount-=Number(cartitemprice)
                       totalamount_sec.innerHTML=totalamount
                    }
                    
                }) //end decr

// Remove item in cart
                 removebtn.addEventListener("click",()=>{
                    cartitem.remove()
                    totalamount-=Number(cartitemToatl.innerHTML)
                       totalamount_sec.innerHTML=totalamount
                    --count
                    cart_count.innerHTML=count
                 })// remove end



        }) // cartitem forEach End
        


    }) // addEventListerner End

}
)// end of forEach

function placeorder()
{
    var cartitemsec1=document.querySelectorAll('.cartitem_section')
    if(count>0)
    {
        alert("Order Placed Successfully\n Total Amount to be Paid : "+totalamount+"/-\n Thanks for shopping with us 💜💜💜")
        cartitemsec1.forEach(cartitem=>{
            cartitem.remove()
        })
        totalamount=0
        totalamount_sec.innerHTML=totalamount
        count=0
        cart_count.innerHTML=count
        addtocartbtns.forEach(addtocartbtn=>{
            addtocartbtn.value="Add to Cart"
            addtocartbtn.disabled=false
               addtocartbtn.style.opacity=1
        addtocartbtn.style.cursor="pointer"
        })

    }
    else
    {
        alert("Your cart is empty !\n Please add items to your cart 😞😞😞")
    }

}

function clearCart()
{
    var cartitemsec1=document.querySelectorAll('.cartitem_section')
    cartitemsec1.forEach(cartitem=>{
        cartitem.remove()
    })
    totalamount=0
    totalamount_sec.innerHTML=totalamount
    count=0
    cart_count.innerHTML=count
    addtocartbtns.forEach(addtocartbtn=>{
        addtocartbtn.value="Add to Cart"
        addtocartbtn.disabled=false
            addtocartbtn.style.opacity=1
        addtocartbtn.style.cursor="pointer"
    })
}