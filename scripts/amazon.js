import{cart} from '../data/cart.js';
import {products} from '../data/products.js'; // 核心原因在这里


let productsHTML = '';


products.forEach((product) =>{
    productsHTML = productsHTML + `
        <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars *10}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${(product.priceCents / 100).toFixed(2)}
          </div>

          <div class="product-quantity-container">
            <select >
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart"
          data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>
    `
})  



document.querySelector('.js-products-grid').innerHTML = productsHTML;

document.querySelectorAll('.js-add-to-cart')
.forEach((button) => {
  button.addEventListener('click',() => {
    const productId = button.dataset.productId;
    
  
    let matchingItem;                      //负责接受找到的地址

    cart.forEach((item) => {
      if(productId === item.productId){//如果找到相同名字，就把地址赋值给matchingItem
        matchingItem = item;
      }
    });

    if(matchingItem){                      //如果matchingItem是有值的，自增
      matchingItem.quantity += 1;
    } else{
      cart.push({
      productId: productId,
      quantity: 1
    });
    }

    let totalQuantity = 0;
    cart.forEach((sum) => {
      totalQuantity += sum.quantity;
    });

    document.querySelector('.js-cart-quantity').innerHTML = totalQuantity;
  });
});