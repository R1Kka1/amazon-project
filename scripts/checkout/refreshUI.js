import { updateCheckoutItems } from "../../data/cart.js";
import { renderOrderSummary } from "./orderSummaryViews.js";
import { renderPaymentSummary } from "./paymentSummary.js";
import { addEventListenerToorderSummary } from "./orderSummaryController.js";
export function refreshUI(){
    renderOrderSummary();
    renderPaymentSummary();
    updateCheckoutItems();

    addEventListenerToorderSummary();
}