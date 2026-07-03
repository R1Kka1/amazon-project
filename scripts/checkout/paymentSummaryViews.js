import { cart,calculateCartQuantity,clearCart } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { getDeliveryOption } from "../../data/deliveryOptions.js";
import {formatCurrency, totalMoney,calculateProductPriceCents,calculateShippingPriceCents} from "../utils/money.js"
import { calculateTotalBeforeTax,calculateTaxCents } from "../utils/money.js";
import { addOrder } from "../../data/orders1.js";

export function renderPaymentSummary(){
/*
  let productPriceCents = 0;
  let shippingPriceCents = 0;  
  
  cart.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);
    productPriceCents += product.priceCents * cartItem.quantity;

    const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
    shippingPriceCents += deliveryOption.priceCents;
  });  
  
  const totalBeforeTaxCents = productPriceCents + shippingPriceCents;
  const taxCents = totalBeforeTaxCents * 0.1;
  const totalCents = totalBeforeTaxCents + taxCents;
*/
    const productPriceCents = calculateProductPriceCents();
    const shippingPriceCents = calculateShippingPriceCents();  
    const totalCents = totalMoney();
    const totalBeforeTaxCents = calculateTotalBeforeTax();
    const taxCents = calculateTaxCents();


  const paymentSummaryHTML = `
    <div class="payment-summary-title">
        Order Summary
    </div>

    <div class="payment-summary-row">
        <div>Items (${calculateCartQuantity()}}):</div>
        <div class="payment-summary-money">
            $${formatCurrency(productPriceCents)}
        </div>
    </div>

    <div class="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div class="payment-summary-money">
            $${formatCurrency(shippingPriceCents)}
        </div>
    </div>

    <div class="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div class="payment-summary-money">
            $${formatCurrency(totalBeforeTaxCents)}
        </div>
    </div>

    <div class="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div class="payment-summary-money">
            $${formatCurrency(taxCents)}
        </div>
    </div>

    <div class="payment-summary-row total-row">
        <div>Order total:</div>
        <div class="payment-summary-money">
            $${formatCurrency(totalCents)}
        </div>
    </div>

    <button class="place-order-button button-primary
        js-place-order">
        Place your order
    </button>
  `;
  
    document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;

    
}

export function showErrorWindow(massage){
    const alertBox = document.createElement('div');

    alertBox.style.cssText=`
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: #f8d7da;
        color: #721c24;
        border: 1px solid #f5c6cb;
        padding: 15px 30px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 9999; /* 确保它死死压在亚马逊页面的最顶层 */
        font-weight: bold;       
    `;

    alertBox.innerHTML = `提示：${massage}`;

    document.body.appendChild(alertBox);

    setTimeout(() => {
    alertBox.remove();
    }, 3000);
}

