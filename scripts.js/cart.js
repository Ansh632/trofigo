export const cart = JSON.parse(localStorage.getItem('cart')) || [];


 export function handleAddTocart(event) {
  const button = event.target.closest('.js-add-to-cart'); 
  if (button) { 
    const foodContainer = button.closest(".food-container");
     const quantitySelectoryElem = foodContainer.querySelector(".js-quantity-selector"); 
     const quantity = Number(quantitySelectoryElem.value);
     const foodId = button.dataset.foodId;
        addToCart(foodId, quantity);
        updateCartCount();
    }
  }

export function addToCart(foodId,quantity) {
   
      const matchingItem = cart.find(cartItem => cartItem.foodId === foodId);
      
      if (matchingItem) {
        // Already in cart → increase quantity
        matchingItem.quantity += quantity;
      } else {
        // Not in cart → add it
        cart.push({
          foodId: foodId,
          quantity: quantity
        })
        
    }
    localStorage.setItem('cart', JSON.stringify(cart));
}
export function updateCartCount() {
  document.querySelector('.js-cart-count').innerHTML = cart.length;
}

