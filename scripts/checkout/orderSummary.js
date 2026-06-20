import {cart,removeFromCart,updateDeliveryOption,calculateCartQuantity} from '../../data/cart.js';     
import { products,getProduct} from '../../data/products.js';
import { formatCurrency } from '../utils/money.js';
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {deliveryOptions,getDeliveryOption} from '../../data/deliveryOptions.js';
import { renderPaymentSummary } from "./paymentSummary.js";


export function renderOrderSummary(){

  let cartSummartHTML = '';

  cart.forEach((cartItem) =>{
      const productId = cartItem.productId;

      const matchingProduct = getProduct(productId);
    
      const deliveryOptionId = cartItem.deliveryOptionId;

      const deliveryOption = getDeliveryOption(deliveryOptionId);

      const today = dayjs();
      const deliveryDate = today.add(
        deliveryOption.deliveryDays,
        'days'
      );
      const dateString = deliveryDate.format(
        'dddd,MMMM D'
      );

      cartSummartHTML +=`
      <div class="cart-item-container 
      js-cart-item-container
      js-cart-item-container-${matchingProduct.id}">
              <div class="delivery-date">
                Delivery date: ${dateString}
              </div>

              <div class="cart-item-details-grid">
                <img class="product-image"
                  src="${matchingProduct.image}">

                <div class="cart-item-details">
                  <div class="product-name">
                    ${matchingProduct.name}
                  </div>
                  <div class="product-price">
                    $${formatCurrency(matchingProduct.priceCents)}
                  </div>
                  <div class="product-quantity js-product-quantity-${matchingProduct.id}">
                    <span>
                      Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                    </span>
                    <span class="update-quantity-link link-primary">
                      Update
                    </span>
                    <span class="delete-quantity-link link-primary js-delete-link
                      js-delete-link-${matchingProduct.id}" 
                      data-product-id="${matchingProduct.id}">
                      Delete
                    </span>
                  </div>
                </div>

                <div class="delivery-options">
                  <div class="delivery-options-title">
                    Choose a delivery option:
                  </div>
                    ${deliveryOptionHTML(matchingProduct,cartItem)}
                </div>
              </div>
            </div>
      `
  });

  function deliveryOptionHTML(matchingProduct,cartItem){
    let html = '';


    deliveryOptions.forEach((deliveryOption) =>{
      const today = dayjs();
      const deliveryDate = today.add(
        deliveryOption.deliveryDays,
        'days'
      );
      const dateString = deliveryDate.format(
        'dddd,MMMM D'
      );

      const priceString = deliveryOption.priceCents === 0 ? 'FREE':`$${formatCurrency(deliveryOption.priceCents)} -`;

      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;
      
      html += `
        <div class="delivery-option js-delivery-option"
          data-product-id="${matchingProduct.id}"
          data-delivery-option-id = "${deliveryOption.id}"  >
          <input type="radio"
          ${isChecked ? 'checked': ''}
          class="delivery-option-input"
          name="delivery-option-${matchingProduct.id}">
          <div>
            <div class="delivery-option-date">
              ${dateString}
            </div>
            <div class="delivery-option-price">
              ${priceString} Shipping
            </div>
          </div>
        </div>
      `
    });

    return html;
  }


  document.querySelector('.js-order-summary').innerHTML = cartSummartHTML;

  document.querySelectorAll('.js-delete-link')
    .forEach((link) =>{
      link.addEventListener('click', () =>{
        const productId = link.dataset.productId;
        removeFromCart(productId);

        const container = document.querySelector(
          `.js-cart-item-container-${productId}`
        );
        
          container.remove();

          renderPaymentSummary();

          //const cartQuantity = calculateCartQuantity();
          // 🎯 降维打击：只改 span 肚子里的数字
          //document.querySelector('.js-items-summary').innerHTML = cartQuantity;
      });
    });

  document.querySelectorAll('.js-delivery-option')
  .forEach((element) => {
    element.addEventListener('click',() => {
      const {productId,deliveryOptionId} = element.dataset;
      /*
      const productId = element.dataset.productId;
      const deliveryOptionId = element.dataset.deliveryOptionId;
      的简写
      */
      updateDeliveryOption(productId,deliveryOptionId)
      
      renderOrderSummary();
      renderPaymentSummary();
    });
  });
  const cartQuantity = calculateCartQuantity();
  // 🎯 降维打击：只改 span 肚子里的数字
  //document.querySelector('.js-items-summary').innerHTML = cartQuantity;
}

