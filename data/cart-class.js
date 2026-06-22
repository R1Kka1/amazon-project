class Cart {
    cartItems;
    #localStorageKey;

    constructor(localStorageKey){
        this.#localStorageKey = localStorageKey;
        this.#loadFromStorage();
    }

    #loadFromStorage(){
        this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey));

        if(!this.cartItems){
            this.cartItems = [
            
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

    saveToStorage(){
        localStorage.setItem(this.#localStorageKey,JSON.stringify(this.cartItems));
    }

    addToCart(productId) {
        let matchingItem;                      //负责接受找到的地址

        this.cartItems.forEach((cartItem) => {
        if(productId === cartItem.productId){//如果找到相同名字，就把地址赋值给matchingItem
            matchingItem = cartItem;
        }
        });

        if(matchingItem){                      //如果matchingItem是有值的，自增
        matchingItem.quantity += 1;
        } else{
        this.cartItems.push({
        productId: productId,
        quantity: 1,
        deliveryOptionId: '1'
        });
        }

        this.saveToStorage();
        //const cartQuantity = calculateCartQuantity();
        // 🎯 降维打击：只改 span 肚子里的数字
        //document.querySelector('.js-items-summary').innerHTML = cartQuantity;

    }

    removeFromCart(productId){
        const newCart = [];
        
        this.cartItems.forEach((cartItem) =>{
            if(cartItem.productId !== productId){
            newCart.push(cartItem);
            }
        });

        this.cartItems = newCart;

        this.saveToStorage();
    }

    updateDeliveryOption(productId,deliveryOptionId){
        let matchingItem;                      //负责接受找到的地址

        this.cartItems.forEach((cartItem) => {
        if(productId === cartItem.productId){//如果找到相同名字，就把地址赋值给matchingItem
        matchingItem = cartItem;
        }
    });

    matchingItem.deliveryOptionId = deliveryOptionId;

    this.saveToStorage();
    }
}

const cart = new Cart('cart-oop');
const businessCart = new Cart('cart-business');



console.log(cart);
console.log(businessCart);
console.log(businessCart instanceof Cart);

/*
export function calculateCartQuantity(){
  let cartQuantity = 0;

  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  return cartQuantity;
}
  */

