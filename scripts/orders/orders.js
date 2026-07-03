import { loadProductsFetch } from '../../data/products.js';
import { initOrders } from './ordersController.js';
import { renderOrders } from './ordersViews.js';

export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order) {
    orders.unshift(order);
    saveToStorage();
}

function saveToStorage() {
    localStorage.setItem('orders',JSON.stringify(orders));
}


async function loadOrderPage(){
    try{
        await loadProductsFetch();
        renderOrders(orders);
        initOrders();
    }catch(error){
        console.log(error);
    }
    
}

loadOrderPage();