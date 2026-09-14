import { foodItems,fetchFoodData} from "./food-data-order/food-data.js";
import { cart } from "./cart.js";
import { renderOrderSummary } from "./orderSummary/orderSummary.js";
import { displayDeliveryInfo } from "./orderSummary/delivery-info.js";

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


/*
new Promise((resolve) => {
  loadFoodItemsGrid(() => {
    resolve();
  });
})
.then(() => {
  renderedCart();
  removeCartItems();
  renderOrderSummary();
  displayDeliveryInfo();
});

```js
// Create a Promise so we can wait for loadFoodItemsGrid()
// to finish loading the food data from the server.
new Promise((resolve) => {

  // loadFoodItemsGrid() is asynchronous because it uses XMLHttpRequest.
  // It calls this callback only after the food data has finished loading.
  loadFoodItemsGrid(() => {

    // Resolve the Promise once the food data is available.
    // This allows the .then() below to start running.
    resolve();
  });

})
.then(() => {

  // Everything below is synchronous, so these functions
  // can be called together inside the same .then().

  // Render the cart after foodItems has been loaded,
  // because this function needs food details like name,
  // image, and price.
  renderedCart();

  // Attach the remove-item event listener after the cart
  // HTML has already been rendered into the page.
  removeCartItems();

  // Render the order summary after food data is available,
  // because the calculations use food item prices.
  renderOrderSummary();

  // Set up the delivery/address information section.
  displayDeliveryInfo();
});
*/



fetchFoodData().then(() => {
  renderedCart();
  removeCartItems();
  renderOrderSummary();
  displayDeliveryInfo();
});


 