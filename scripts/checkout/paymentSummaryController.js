import {showErrorWindow} from "./paymentSummaryViews.js"
import { clearCart,cart } from "../../data/cart.js";
import { addOrder } from "../../data/orders1.js";

export function initPaymentSummary(){
    const button = document.querySelector('.js-place-order');
        button.addEventListener('click', async () => {
    
            button.disabled = true;
            button.innerText = 'Placing order...';
    
            try {
                const response = await fetch('https://supersimplebackend.dev/orders', {
                    method: 'POST',
                    headers: {
                        'Content-Type':'application/json'    
                    },
                    body: JSON.stringify({
                        cart: cart
                    })
                });
                if(response.ok){
                const order = await response.json();
                addOrder(order);  
                clearCart();
                window.location.href = 'orders.html';
                return;
                }else{
                    console.log(`server error : ${response.status}`);
                    showErrorWindow('服务器开小差了，创建订单失败！');
                }
            } 
    
            catch (error) {
                console.log('Unexpected error. Please try again later.');
                showErrorWindow('网络连接失败，请检查您的网络设置！');
            }
    
            finally{
                button.disabled = false;
                button.innerHTML = 'Place your order';
            }
            
        });
}