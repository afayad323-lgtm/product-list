//selectors
let products = document.querySelector('.products');
let cart = document.querySelector('.cart');
let cartProduct = [];
let cartItems = document.querySelector('.cart-items')
let span =document.querySelector('.number');
let confirmBtn = document.querySelector('.confirm');
let modal = document.querySelector('.modal');
let orderDetails = document.querySelector('.order-details')
let orderTotal = document.querySelector('.order-total')
let okBtn = document.querySelector('.ok-btn')
let cancelBtn = document.querySelector('.cancel-btn')
let saveCart = localStorage.getItem('cart');

if (saveCart){
  try {
    cartProduct = JSON.parse(saveCart) || [];
  } catch {
    cartProduct = [];
  }
  renderCart();
}


//get data 
fetch('/product-list-with-cart-main/data.json').then(Response => Response.json()).then(data => {
    data.forEach(item => {
        let card = document.createElement('div');
        card.className = 'card-desert';
        card.innerHTML = `
        <img src="${item.image.desktop}" alt="${item.name}">
        <button class="card-btn">ADD To Card</button>
        <p>${item.category}</p>
        <h3>${item.name}</h3>
        <small>${item.price} EGP</small>

        `
        products.appendChild(card);

        //add to cart 

let add = card.querySelector('.card-btn');

        add.addEventListener('click', function(){
    let existing = cartProduct.find(p => p.name === item.name);
    if (existing){
        existing.qty += 1;
    }else {
        cartProduct.push({...item, qty: 1})
    }
    renderCart();
});
});
}).catch(Error => console.log('error'));



function renderCart() {
  cartItems.innerHTML = ''; // امسح المحتوى القديم
  cartProduct.forEach(item => {
    let cartValue = document.createElement('div');
    cartValue.className = 'cart-value';
    let itemTotal = item.price * item.qty;
    cartValue.innerHTML = `
      <p>Name: ${item.name}</p>
      <small>Price: ${item.price} EGP</small>
      <p>Qty: ${item.qty}</p>
      <p>total: ${itemTotal}</p>
        <button class="decrease">-</button>
        <button class="increase">+</button>
        <button class="remove">Remove</button>
        <span class="total"></span>
      `;
      cartItems.appendChild(cartValue);

    let increase = cartValue.querySelector('.increase');
    increase.addEventListener('click', function(){
        item.qty += 1;
        renderCart();
    })

    let decrease = cartValue.querySelector('.decrease');
    decrease.addEventListener('click', function(){
        item.qty -= 1;
        if (item.qty <= 0){
            cartProduct = cartProduct.filter(p => p.name !== item.name);
        }
        
    
        renderCart();
    })
    let remove = cartValue.querySelector('.remove')
        remove.addEventListener('click', function(){
          cartProduct = cartProduct.filter(p => p.name !== item.name);
          renderCart();
          totalPrice();
          

          
        })
    totalPrice();

    
  });
  localStorage.setItem('cart', JSON.stringify(cartProduct));
  if (cartProduct.length === 0){
  confirmBtn.style.display = 'none';
  span.style.display = 'none';
}else {
  confirmBtn.style.display = 'block';
  span.style.display = 'block';
}
}


function totalPrice(){
    let total = cartProduct.reduce((sum, item)=> sum+ item.price * item.qty, 0);
    span.textContent = `total price: ${total}`;
    
};


//confirm order




confirmBtn.addEventListener('click',function(){
  modal.classList.add('show');
  orderDetails.innerHTML = '';
  cartProduct.forEach(item => {
     
  let details = document.createElement('p');
  details.textContent = `Products: ${item.name}, Qty: ${item.qty}, price: ${item.qty * item.price} EGP `
  orderDetails.appendChild(details);
  })
      let total = cartProduct.reduce((sum, item)=> sum+ item.price * item.qty, 0);
orderTotal.textContent = `total price: ${total}`;


})

okBtn.addEventListener('click', function(){
   alert('order confirmed')
  cartProduct = [];
  renderCart();
  totalPrice();
  modal.classList.remove('show');
 
})
cancelBtn.addEventListener('click', function(){
  modal.classList.remove('show');
  renderCart();
})

