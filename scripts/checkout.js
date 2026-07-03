import { renderPaymentSummary } from "./checkout/paymentSummaryViews.js";
import { loadProducts,loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";
import {refreshUI} from "./checkout/refreshUI.js"
import { initCheckout } from "./checkout/orderSummaryController.js"; 
// import "../data/cart-class.js";
// import '../data/backend-practice.js';
import { initPaymentSummary } from "./checkout/paymentSummaryController.js";

async function loadPage(){
    try{
        // throw 'error1';

        await loadProductsFetch();
    
        const value = await new Promise((resolve,reject) => {
            // throw 'error2';
            loadCart(() => {
                // reject('error3');
                resolve('value3');
            });
        })

        refreshUI();
        initCheckout();
        initPaymentSummary();
    } catch (error) {
        console.log(error);
    }

    
}
loadPage();

/*
Promise.all([
    loadProductsFetch(),
    new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    })

]).then((values) => {
    console.log(values);
    renderOrderSummary();
    renderPaymentSummary();
});
*/

/*
new Promise((resolve) => {
    loadProducts(() => {
        resolve('value1');
    });

}).then((value) => {
    console.log(value);

    return new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    });

}).then(() => {
    renderOrderSummary();
    renderPaymentSummary();
});
*/

/*
loadProducts(() => {
    renderOrderSummary();
    renderPaymentSummary();
});
*/
