import {
  fetchRestaurantData
} from "./restaurant-folder/restaurant-data.js";

import {
  updateCartCount
} from "./cart.js";


fetchRestaurantData().then((restaurants) => {
  renderRestaurants(restaurants)
  handleRestaurantSearch(restaurants);
})


// CHANGED:
// Show the current total cart quantity
// when the restaurant homepage loads.
updateCartCount();



function handleRestaurantSearch(restaurants) {

  const searchBar =
    document.querySelector('.js-restaurant-search');


  searchBar.addEventListener('keydown', (event) => {

    if (event.key === 'Enter') {

      const searchItem =
        searchBar.value.trim().toLowerCase();


      if (searchItem === '') {

        renderRestaurants(restaurants);

        return;
      }


      const filteredRestaurants =
        restaurants.filter((restaurant) => {


          const matchingCuisine =
            restaurant.cuisines.find((cuisine) => {

              return cuisine
                .toLowerCase() === searchItem;

            });


          return (
            restaurant.name.toLowerCase() === searchItem ||
            matchingCuisine
          );

        });


      renderRestaurants(filteredRestaurants);

    }

  });

}



function renderRestaurants(restaurantList) {

  let restaurantHtml = "";


  restaurantList.forEach((restaurant) => {

    let cuisineHtml = "";


    restaurant.cuisines.forEach((cuisine) => {

      cuisineHtml += `
        <span class="cuisine-tag">
          ${cuisine}
        </span>
      `;

    });


    restaurantHtml += `
      <a
        href="restaurant.html?id=${restaurant.id}"
        class="restaurant-card-link"
      >

        <article
          class="restaurant-card js-restaurant-card"
          data-restaurant-id="${restaurant.id}"
        >

          <div class="restaurant-image-container">

            <img
              class="restaurant-image"
              src="${restaurant.image}"
              alt="${restaurant.name}"
            >


            <div class="rating-badge">

              <span class="rating-star">
                ★
              </span>

              ${restaurant.rating.stars}

            </div>


            <div class="time-badge">
              ${restaurant.deliveryTime}
            </div>

          </div>


          <div class="restaurant-info">

            <div class="restaurant-top-row">

              <div>

                <h3 class="restaurant-name">
                  ${restaurant.name}
                </h3>


                <p class="restaurant-tagline">
                  ${restaurant.description}
                </p>

              </div>


              <div class="restaurant-arrow">
                →
              </div>

            </div>


            <div class="restaurant-cuisines">

              ${cuisineHtml}

            </div>


            <div class="restaurant-footer">

              <div>

                <div class="delivery-label">
                  DELIVERY
                </div>


                <div class="delivery-fee">

                  ${
                    restaurant.deliveryFee === 0

                      ? "FREE"

                      : `₹${restaurant.deliveryFee} fee`
                  }

                </div>

              </div>


              <div class="restaurant-status">

                ${
                  restaurant.isOpen
                    ? "OPEN NOW"
                    : "CLOSED"
                }

              </div>

            </div>

          </div>

        </article>

      </a>
    `;

  });


  document.querySelector(
    ".js-restaurant-grid"
  ).innerHTML =
    restaurantHtml;

}



/*

import { foodItems,fetchFoodData} from "./food-data.js";
import { handleAddTocart,updateCartCount} from "../cart.js";

fetchFoodData().then(renderedFoodItems);

export function renderedFoodItems() {

let foodItemHtml = '';

foodItems.forEach((item) => {

  foodItemHtml += `

    <div class="food-container">

      <div class="food-image-container">

        <img
          class="food-image"
          src="${item.image}"
          alt="${item.name}"
        >

      </div>


      <div class="food-name">
        ${item.name}
      </div>


      <div class="food-rating">

        <span>
          ${item.rating.stars} ★
        </span>

        <span class="food-rating-count link-primary">
          ${item.rating.count}
        </span>

      </div>


      <div class="food-price">
        ₹${item.pricePaise / 100}
      </div>


      <select class="quantity-selector js-quantity-selector">

        <option value="1">1</option>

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


      <button
        class="add-to-cart-button js-add-to-cart"
        data-food-id="${item.id}"
      >

        Add to Cart

      </button>

    </div>
  `;

});


document.querySelector(
  '.food-container-grid'
).innerHTML =
  foodItemHtml;


updateCartCount();


document.querySelector(
  '.js-food-list-container'
).addEventListener(
  'click',
  (event) => {

    handleAddTocart(event);

  }
);

}

*/