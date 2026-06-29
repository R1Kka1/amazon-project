import { calculateCartQuantity } from "./cart.js";


//更新购物车
export function updateCartQuantityDOM() {
    let cartQuantity = 0;
    cartQuantity = calculateCartQuantity();

    const cartQuantityEle = document.querySelector('.js-cart-quantity');

    // 2. 💡 核心保底机制：如果在页面上找不到这个元素（比如在运行 Jasmine 测试时），就直接退出函数，不往下执行
    if (!cartQuantityEle) return;

    // 3. 只有当元素确实存在时，才去修改 innerHTML
    cartQuantityEle.innerHTML = cartQuantity;
}