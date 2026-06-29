import { calculateCartQuantity } from "./cart.js";


//更新购物车
export function updateCartQuantityDOM() {
    let cartQuantity = 0;
    cartQuantity = calculateCartQuantity();

    document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
}