import { updateCheckoutItems } from "../../data/cart.js";
import { renderOrderSummary } from "./orderSummaryViews.js";
import { renderPaymentSummary } from "./paymentSummary.js";
import { initCheckout } from "./orderSummaryController.js";
export function refreshUI(){
    renderOrderSummary();
    renderPaymentSummary();
    updateCheckoutItems();

    
}