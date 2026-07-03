import { addToCart,calculateCartQuantity } from "../../data/cart.js";

export function initOrders(){
    const ordersE1 = document.querySelector('.js-orders-grid');

    if(!ordersE1) return;

    ordersE1.addEventListener('click',(event) => {
        const btnBuyAgain = event.target.closest('.js-button-buyagain');

        if(btnBuyAgain){
            const productId = btnBuyAgain.dataset.productId;

            addToCart(productId);
            updateOrderQuantity();

            // ✅ 顺便加上按钮反馈（你之前想要的）
            const originalText = btnBuyAgain.textContent;
            btnBuyAgain.textContent = '✅ Added!';
            btnBuyAgain.disabled = true;
            setTimeout(() => {
                btnBuyAgain.textContent = originalText;
                btnBuyAgain.disabled = false;
            }, 2000);
        }

    });
}

function updateOrderQuantity(){
    document.querySelector('.js-order-cart-quantity').innerHTML = calculateCartQuantity();
}
