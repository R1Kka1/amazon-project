import { removeFromCart,addCartItemQuantity,updateDeliveryOption, reduceCartItemQuantity } from "../../data/cart.js";
import { refreshUI } from "./refreshUI.js";
export function initCheckout(){
    const orderSummaryE1 = document.querySelector('.js-order-summary');
    if(!orderSummaryE1) return;

    orderSummaryE1.addEventListener('click',(event) => {
        //delete
        const deleteBtn = event.target.closest('.js-delete-link');
        if(deleteBtn){
            const productId = deleteBtn.dataset.productId;
            removeFromCart(productId);
            refreshUI();
            return;
        }

        //update
        const updateBtn = event.target.closest('.js-update-link');
        if(updateBtn){
            const productId = updateBtn.dataset.productId;
            addCartItemQuantity(productId);
            refreshUI();
            return;
        } 

        //reduce
        const reduceBtn = event.target.closest('.js-reduce-link');
        if(reduceBtn){
            const productId = reduceBtn.dataset.productId;
          
            reduceCartItemQuantity(productId);
                
            refreshUI();
            return;
        }

        //develivery
        const deliveryOption = event.target.closest('.js-delivery-option');
        if(deliveryOption){
            const {productId,deliveryOptionId} = deliveryOption.dataset;
            updateDeliveryOption(productId,deliveryOptionId);
            refreshUI();
            return;
        }
    });
    
}