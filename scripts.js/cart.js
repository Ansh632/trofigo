export const cart = JSON.parse(localStorage.getItem('cart')) || [];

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