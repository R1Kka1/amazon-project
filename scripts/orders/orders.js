import { loadProductsFetch } from '../../data/products.js';
import { initOrders } from './ordersController.js';
import { renderOrders } from './ordersViews.js';
import { orders, addOrder } from '../../data/orders1.js';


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