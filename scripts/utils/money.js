import { cart } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { getDeliveryOption } from "../../data/deliveryOptions.js";

export function formatCurrency(priceCents) {
  return (Math.round(priceCents) / 100).toFixed(2);
}

export default formatCurrency;

export function totalMoney(){
  
  const totalBeforeTax = calculateTotalBeforeTax();
  const tax = Math.round(totalBeforeTax * 0.1); // 直接在这里算税，或者传入参数
  return totalBeforeTax + tax;
}

export function calculateProductPriceCents(){
  let productPriceCents = 0;

  cart.forEach((cartItem) => {
      const product = getProduct(cartItem.productId);
      productPriceCents += product.priceCents * cartItem.quantity;
  });  
  return productPriceCents;
}

export function calculateShippingPriceCents(){
  let shippingPriceCents = 0;

  cart.forEach((cartItem) => {
      const deliveryOption = getDeliveryOption(cartItem.deliveryOptionId);
      shippingPriceCents += deliveryOption.priceCents;
  });  
  return shippingPriceCents;
}

export function calculateTotalBeforeTax(){
  const productPriceCents = calculateProductPriceCents();
  const shippingPriceCents = calculateShippingPriceCents();  

  return productPriceCents + shippingPriceCents;
}

export function calculateTaxCents(){
  const totalBeforeTaxCents = calculateTotalBeforeTax();

  return Math.round(totalBeforeTaxCents * 0.1);
}