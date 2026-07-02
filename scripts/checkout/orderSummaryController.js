import { removeFromCart,addCartItemQuantity,updateDeliveryOption, reduceCartItemQuantity,findProduct } from "../../data/cart.js";
import { refreshUI } from "./refreshUI.js";
export function addEventListenerToorderSummary(){
    
    document.querySelectorAll('.js-delete-link').forEach((link) => {
        link.addEventListener('click',() => {
            const productId = link.dataset.productId;
            removeFromCart(productId);
            
            const container = document.querySelector(
                `.js-cart-item-container-${productId}`
            );
            
            container.remove();

            refreshUI();
            
        });
    });

    //update
    document.querySelectorAll('.js-update-link').forEach((link) => {
        link.addEventListener('click', () =>{
            
            const productId = link.dataset.productId;
            addCartItemQuantity(productId);

            refreshUI();
        });
    });

    document.querySelectorAll('.js-delivery-option').forEach((element) => {
        element.addEventListener('click',() => {
            
          const {productId,deliveryOptionId} = element.dataset;
          /*
          const productId = element.dataset.productId;
          const deliveryOptionId = element.dataset.deliveryOptionId;
          的简写
          */
          updateDeliveryOption(productId,deliveryOptionId)
          
          refreshUI();
        });
    });

    document.querySelectorAll('.js-reduce-link').forEach((element) => {
        element.addEventListener('click',() => {
            
          const productId = element.dataset.productId;
          const matchingItem = findProduct(productId);
    
          if(!matchingItem) return;
          
          reduceCartItemQuantity(productId);
            
        refreshUI();
        })
      });
}