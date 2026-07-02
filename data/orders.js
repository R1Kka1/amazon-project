import {formatCurrency} from '../scripts/utils/money.js'
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { getProduct,loadProductsFetch } from './products.js';
import { addToCart,calculateCartQuantity } from './cart.js';

export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order) {
    orders.unshift(order);
    saveToStorage();
}

function saveToStorage() {
    localStorage.setItem('orders',JSON.stringify(orders));
}
console .log (orders);


export function renderOrders(){
    let ordersHTML = '';

    orders.forEach((order) => {
        const orderId = order.id;
        const totalCents = formatCurrency(order.totalCostCents);
        const orderTime = order.orderTime;
        

        ordersHTML += `
            
                <div class="order-container">
                
                <div class="order-header">
                    <div class="order-header-left-section">
                    <div class="order-date">
                        <div class="order-header-label">Order Placed:</div>
                        <div>${orderTime}</div>
                    </div>
                    <div class="order-total">
                        <div class="order-header-label">Total:</div>
                        <div>$${totalCents}</div>
                    </div>
                    </div>

                    <div class="order-header-right-section">
                    <div class="order-header-label">Order ID:</div>
                    <div>${orderId}</div>
                    </div>
                </div>
                <div class="order-details-grid">
                    ${renderOrderProducts(order.products)}
                </div>
                
                
            </div>
        
        `
    });

    document.querySelector('.js-orders-grid').innerHTML = ordersHTML;

    document.querySelectorAll('.js-button-buyagain').forEach((element) => {
        element.addEventListener('click',() => {
            const productId = element.dataset.productId;

            addToCart(productId);
        })
    })
    updateOrderQuantity();
}

function renderOrderProducts(products){
    let orderProductsHTML = '';

    products.forEach((productItem) => {
        const productId = productItem.productId;
        const matchingProduct = getProduct(productId);
        const productQuantity = productItem.quantity;

        if(!matchingProduct) return;
        
        orderProductsHTML += `
            
                <div class="product-image-container">
                <img src="${matchingProduct.image}">
                </div>

                <div class="product-details">
                <div class="product-name">
                    ${matchingProduct.name}
                </div>
                <div class="product-delivery-date">
                    Arriving on: August 15
                </div>
                <div class="product-quantity">
                    Quantity: ${productQuantity}
                </div>
                <button class="buy-again-button button-primary js-button-buyagain"
                data-product-id="${matchingProduct.id}">
                    <img class="buy-again-icon" src="images/icons/buy-again.png">
                    <span class="buy-again-message
                     " >Buy it again</span>
                </button>
                </div>

                <div class="product-actions">
                <a href="tracking.html?orderId=123&productId=456">
                    <button class="track-package-button button-secondary">
                    Track package
                    </button>
                </a>
                </div>

        `
    });
    return orderProductsHTML;
}

function updateOrderQuantity(){
    document.querySelector('.js-order-cart-quantity').innerHTML = calculateCartQuantity();
}


async function loadOrderPage(){
    try{
        await loadProductsFetch();
        renderOrders();
    }catch(error){
        console.log('Unexpected error. Please try again later.');
    }
    
}

loadOrderPage();