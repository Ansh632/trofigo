import { foodItems } from "./food-data-order/food-data.js";
import { cart } from "./cart.js";
import { renderOrderSummary } from "./orderSummary/orderSummary.js";

function renderedCart() {
  let foodItemCartHtml = '';

  // 1. Build the HTML string
  cart.forEach((cartItem) => {
    const matchingFoodItem = foodItems.find(foodItem => foodItem.id === cartItem.foodId);

    foodItemCartHtml += `
      <div class="order-item">
        <div class="item-image-container">
          <img src="${matchingFoodItem.image}" alt="${matchingFoodItem.name}" class="item-image">
        </div>

        <div class="item-details">
          <h2 class="item-name">${matchingFoodItem.name}</h2>

          <div class="item-price">
            ₹${matchingFoodItem.pricePaise / 100}
          </div>

          <div class="item-restaurant">FoodMart Kitchen</div>

          <div class="item-actions">
            <label>${cartItem.quantity}</label>

            <!-- Clean button with NO inline onclick code -->
            <button class="remove-button js-remove-btn" data-id=${cartItem.foodId}>
              Remove
            </button>
          </div>
        </div>
      </div>
    `;
  });

  // 2. Inject the HTML into the DOM
  document.querySelector('.js-order-items').innerHTML = foodItemCartHtml;
  document.querySelector('.js-back-to-cart').innerHTML = cart.length;


}

function removeCartItems(){
    // 3. Attach Event Listeners AFTER inserting HTML into the DOM
   document.querySelector('.js-order-items').addEventListener('click',(event) => {
    const foodId = event.target.dataset.id
      const index = cart.findIndex(cartItem => cartItem.foodId === foodId)
      if (index !== -1) {
          cart.splice(index,1);
           localStorage.setItem('cart', JSON.stringify(cart));
          renderedCart();
          renderOrderSummary();
      }
   
   })
}

// Initial render when the module loads
console.log("main script started");

renderedCart();
console.log("cart rendered");

removeCartItems();
console.log("remove listeners added");

renderOrderSummary();
console.log("order summary rendered");

 