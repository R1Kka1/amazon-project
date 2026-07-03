import { updateCheckoutItems } from "../../data/cart.js";
import { renderOrderSummary } from "./orderSummaryViews.js";
import { renderPaymentSummary } from "./paymentSummaryViews.js";
import { initCheckout } from "./orderSummaryController.js";
export function refreshUI(){
    renderOrderSummary();
    renderPaymentSummary();
    updateCheckoutItems();

    
}