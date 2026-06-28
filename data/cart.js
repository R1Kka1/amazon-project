
export let cart;


loadFromStorage();

export function loadFromStorage(){
  cart = JSON.parse(localStorage.getItem('cart'));

  if(!cart){
    cart = [
      
      {
        productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 2,
        deliveryOptionId: '1'
      },
      {
        productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity: 1,
        deliveryOptionId: '2'
      }];
  }
}

export function saveToStorage(){
  localStorage.setItem('cart',JSON.stringify(cart));
}



export function addToCart(productId) {
    let matchingItem = findProduct(productId);                    //负责接受找到的地址

    if(matchingItem){                      //如果matchingItem是有值的，自增
      matchingItem.quantity += 1;
    } else{
      cart.push({
      productId: productId,
      quantity: 1,
      deliveryOptionId: '1'
    });
    }

    saveToStorage();

    updateCartQuantityDOM();
}

export function findProduct(productId){
  let matchingItem;                      //负责接受找到的地址

  cart.forEach((cartItem) => {
    if(productId === cartItem.productId){//如果找到相同名字，就把地址赋值给matchingItem
      matchingItem = cartItem;
    }
  });
  return matchingItem;
}

//删除
export function removeFromCart(productId){
  const newCart = [];
  
  cart.forEach((cartItem) =>{
    if(cartItem.productId !== productId){
      newCart.push(cartItem);
    }
  });

  cart = newCart;

  saveToStorage();

}

//计算配送日期
export function updateDeliveryOption(productId,deliveryOptionId){
  let matchingItem;                      //负责接受找到的地址

  cart.forEach((cartItem) => {
    if(productId === cartItem.productId){//如果找到相同名字，就把地址赋值给matchingItem
      matchingItem = cartItem;
    }
  });

  matchingItem.deliveryOptionId = deliveryOptionId;

  saveToStorage();
}

//计算购物车总数
export function calculateCartQuantity(){
  let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  return cartQuantity;
}

//更新购物车
export function updateCartQuantityDOM() {
    let cartQuantity = 0;
    cartQuantity = calculateCartQuantity();

    document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
}

export function loadCart(fun){
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
    console.log(xhr.response)


    fun();
  });

  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}

//更新结算页面上面Items数据
export function updateCheckoutItems(){
  const cartItemsSummary = calculateCartQuantity();
  document.querySelector('.js-items-summary').innerHTML = cartItemsSummary;
}
