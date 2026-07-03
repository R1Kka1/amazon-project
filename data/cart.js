
export let cart;


loadFromStorage();

export function loadFromStorage(){
  cart = JSON.parse(localStorage.getItem('cart'));

  
  if(!cart){
    cart = [];
  }
  
}

export function saveToStorage(){
  localStorage.setItem('cart',JSON.stringify(cart));
}



export function addToCart(productId,quantity = 1) {
    let matchingItem = findProduct(productId);                    //负责接受找到的地址

    if(matchingItem){                      //如果matchingItem是有值的，自增
      matchingItem.quantity += quantity;
    } else{
      cart.push({
      productId: productId,
      quantity: quantity,
      deliveryOptionId: '1'
    });
    }

    saveToStorage();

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
//update +1
export function addCartItemQuantity(productId){
    let matchingItem;
      matchingItem = findProduct(productId);
      if(matchingItem){
        matchingItem.quantity += 1;
      }
    saveToStorage();
    return matchingItem;
}
//reduce -1 
export function reduceCartItemQuantity(productId){
  const matchingItem = findProduct(productId);
  if(!matchingItem) return;

  if (matchingItem.quantity > 1) {
    matchingItem.quantity -= 1;
    saveToStorage();
    return matchingItem;
  } else {
    removeFromCart(productId); // 内部已 saveToStorage
  }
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
  const itemsElement = document.querySelector('.js-items-summary');
  if(!itemsElement) return;
  itemsElement.innerHTML = cartItemsSummary;
}

//在点击结算时 清空购物车
export function clearCart(){
  cart=[];
  saveToStorage();
}