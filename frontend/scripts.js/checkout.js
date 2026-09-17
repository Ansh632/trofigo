import {
  fetchFoodData
} from "./restaurant-folder/restaurant-data.js";

import {
  cart
} from "./cart.js";

import {
  renderOrderSummary
} from "./orderSummary/orderSummary.js";

import {
  displayDeliveryInfo
} from "./orderSummary/delivery-info.js";

import {
  getTotalCartQuantity
} from "./orderSummary/order-calculations.js";
/*
  Address and payment functionality
  does not depend on food data.

  So we connect it immediately.
*/
displayDeliveryInfo();



function renderedCart(foodItems) {

  let foodItemCartHtml = '';


  cart.forEach((cartItem) => {

    const matchingFoodItem = foodItems.find(
      foodItem => foodItem.id === cartItem.foodId
    );


    foodItemCartHtml += `
      <div class="order-item">

        <div class="item-image-container">

          <img
            src="${matchingFoodItem.image}"
            alt="${matchingFoodItem.name}"
            class="item-image"
          >

        </div>


        <div class="item-details">

          <h2 class="item-name">
            ${matchingFoodItem.name}
          </h2>


          <div class="item-price">
            ₹${matchingFoodItem.pricePaise / 100}
          </div>


          <div class="item-restaurant">
            FoodMart Kitchen
          </div>


          <div class="item-actions">

            <label>
              ${cartItem.quantity}
            </label>


            <button
              class="remove-button js-remove-btn"
              data-id="${cartItem.foodId}"
            >
              Remove
            </button>

          </div>

        </div>

      </div>
    `;

  });


  document.querySelector(
    '.js-order-items'
  ).innerHTML = foodItemCartHtml;


  const totalCartQuantity =
    getTotalCartQuantity(cart);


  document.querySelector(
    '.js-back-to-cart'
  ).innerHTML =
    `${totalCartQuantity} items`;

}



function removeCartItems(foodItems) {

  document.querySelector(
    '.js-order-items'
  ).addEventListener('click', (event) => {

    const foodId =
      event.target.dataset.id;


    const index =
      cart.findIndex(
        cartItem =>
          cartItem.foodId === foodId
      );


    if (index !== -1) {

      cart.splice(index, 1);


      localStorage.setItem(
        'cart',
        JSON.stringify(cart)
      );


      renderedCart(
        foodItems
      );


      renderOrderSummary(
        foodItems
      );

    }

  });

}



const restaurantId =
  cart[0]?.restaurantId;



if (restaurantId) {

  fetchFoodData(
    restaurantId
  ).then((foodItems) => {

    renderedCart(
      foodItems
    );


    removeCartItems(
      foodItems
    );


    renderOrderSummary(
      foodItems
    );

  });

}