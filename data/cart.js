export const cart = [];


export function addToCart(productId) {
   let matchingItem;                      //负责接受找到的地址

    cart.forEach((cartItem) => {
      if(productId === cartItem.productId){//如果找到相同名字，就把地址赋值给matchingItem
        matchingItem = cartItem;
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
}