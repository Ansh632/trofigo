import {
  fetchRestaurantById,
  fetchFoodData
} from "./restaurant-data.js";

import {
  handleAddTocart,
  updateCartCount
} from "../cart.js";


const url = new URL(window.location.href);

const restaurantId = url.searchParams.get("id");



/*

fetchRestaurantData().then((restaurants) => {
const matchingRestaurant = restaurants.find(restaurant => restaurant.id === restaurantId);
renderRestaurantHero(matchingRestaurant);
})

*/


fetchRestaurantById(restaurantId).then((matchingRestaurant) => {

  renderRestaurantHero(matchingRestaurant);

});




/*
fetchFoodData().then((foodItems) => {
  const restaurantFoodItems = foodItems.filter(
    foodItem => foodItem.restaurantId === restaurantId
  );
  console.log(restaurantFoodItems)

  renderCategories(restaurantFoodItems);
  renderMenu(restaurantFoodItems);
  handleMenuSearch(restaurantFoodItems);

});
*/


/*
 newly update code now fetch item only gives 9 filtered food item 
 for the provided resturants id which we pass here and then
 our fetch passes it to backend which does all the processing
*/


fetchFoodData(restaurantId).then((foodItems) => {

  console.log(foodItems);

  renderCategories(foodItems);

  renderMenu(foodItems);

  handleMenuSearch(foodItems);

});



// CHANGED:
// when restaurant page first loads,
// show whatever quantity is already in the cart
updateCartCount();



// CHANGED:
// Connect the ADD buttons generated inside renderMenu()
// with your existing cart logic.
//
// We attach the listener to .js-menu-grid because renderMenu()
// keeps replacing its innerHTML when searching/filtering.
//
// The menu-grid itself stays in the HTML, so this listener survives.
document.querySelector('.js-menu-grid')
  .addEventListener('click', (event) => {

    handleAddTocart(
      event,
      restaurantId
    );

  });



function handleMenuSearch(restaurantFoodItems) {

  const searchBar =
    document.querySelector('.js-menu-search');


  searchBar.addEventListener('keydown', (event) => {

    if (event.key === 'Enter') {

      const searchItem =
        searchBar.value.trim().toLowerCase();


      if (searchItem === '') {

        renderMenu(restaurantFoodItems);

        return;
      }


      const filteredFoodItems =
        restaurantFoodItems.filter((foodItem) => {

          return foodItem.name
            .toLowerCase()
            .includes(searchItem);

          /*
           check right side contain anyword that left sie has
           if true that is obj is stored
          */

        });


      /*
        return foodItem.name.toLowerCase() === searchItem;

        "margherita pizza" === "pizza"

        → are they exactly the same whole string?
        → false


        foodItem.name.toLowerCase().includes(searchItem);

        LEFT SIDE:

        the full food name

        "margherita pizza"


        RIGHT SIDE:

        what user typed

        "pizza"
      */


      renderMenu(filteredFoodItems);

    }

  });

}



function renderRestaurantHero(matchingRestaurant) {

  let cuisineHtml = "";


  matchingRestaurant.cuisines.forEach((cuisine) => {

    cuisineHtml += `
      <span>${cuisine}</span>
    `;

  });


  const restaurantHeroHtml = `
    <div class="hero-content">

      <div class="restaurant-label">
        ${cuisineHtml}
      </div>


      <h1 class="hero-title">
        ${matchingRestaurant.name}
      </h1>


      <p class="hero-description">
        ${matchingRestaurant.description}
      </p>


      <div class="hero-meta">

        <div class="meta-pill rating">
          ★ ${matchingRestaurant.rating.stars}
        </div>


        <div class="meta-pill">
          ${matchingRestaurant.deliveryTime}
        </div>


        <div class="meta-pill">

          ${
            matchingRestaurant.deliveryFee === 0

              ? "Free delivery"

              : `₹${matchingRestaurant.deliveryFee} delivery`
          }

        </div>


        <div class="meta-pill">

          ${
            matchingRestaurant.isOpen

              ? "OPEN NOW"

              : "CLOSED"
          }

        </div>

      </div>

    </div>


    <div class="restaurant-hero-image-wrap">

      <img
        class="restaurant-hero-image"
        src="${matchingRestaurant.image}"
        alt="${matchingRestaurant.name}"
      >

    </div>
  `;


  document.querySelector(".js-restaurant-hero").innerHTML =
    restaurantHeroHtml;

}




function renderCategories(restaurantFoodItems) {

  const categories = [];


  restaurantFoodItems.forEach((foodItem) => {

    if (!categories.includes(foodItem.category)) {

      categories.push(foodItem.category);

    }

  });


  let categoriesHtml = `
    <button
      class="category-button js-category-button"
      data-category="All">
      All
    </button>
  `;


  categories.forEach((category) => {

    categoriesHtml += `
      <button
        class="category-button js-category-button"
        data-category="${category}">
        ${category}
      </button>
    `;

  });


  document.querySelector(".js-category-container").innerHTML =
    categoriesHtml;


  document.querySelectorAll('.js-category-button')
    .forEach((button) => {

      button.addEventListener('click', () => {

        const category =
          button.dataset.category;


        renderedCategoryItems(
          category,
          restaurantFoodItems
        );

      });

    });

}



function renderedCategoryItems(
  category,
  restaurantFoodItems
) {


  if (category === "All") {

    renderMenu(restaurantFoodItems);

    return;

  }


  const categoryFoodItems =
    restaurantFoodItems.filter(

      foodItem =>
        foodItem.category === category

    );


  renderMenu(categoryFoodItems);

}



function renderMenu(restaurantFoodItems) {

  let menuItemsHtml = "";


  restaurantFoodItems.forEach((foodItem) => {

    menuItemsHtml += `
      <article
        class="menu-item js-menu-item"
        data-food-id="${foodItem.id}"
      >


        <div class="menu-item-content">


          <div class="food-type">
            ${foodItem.isVeg ? "VEG" : "NON-VEG"}
          </div>


          <h3 class="menu-item-name">
            ${foodItem.name}
          </h3>


          <div class="menu-item-price">
            ₹${foodItem.pricePaise / 100}
          </div>


          <p class="menu-item-description">
            ${foodItem.description}
          </p>


          <div class="item-badge">
            ★ ${foodItem.rating.stars}
          </div>


        </div>


        <div class="menu-item-image-wrap">


          <img
            class="menu-item-image"
            src="${foodItem.image}"
            alt="${foodItem.name}"
          >


          <button
            class="add-button js-add-button"
            data-food-id="${foodItem.id}"
          >
            ADD
          </button>


        </div>


      </article>
    `;

  });


  document.querySelector(".js-menu-grid").innerHTML =
    menuItemsHtml;

}



/*

import { restaurants,fetchFoodData } from "./restaurant-data.js";

const url = new URL(window.location.href);
//console.log(url);

const restaurantId = url.searchParams.get("id");
//console.log(restaurantId);

const matchingRestaurant = restaurants.find(
  restaurant => restaurant.id === restaurantId
);
//console.log(matchingRestaurant);



renderRestaurantHero();

function renderRestaurantHero() {
  let cuisineHtml = "";

  matchingRestaurant.cuisines.forEach((cuisine) => {
    cuisineHtml += `
      <span>${cuisine}</span>
    `;
  });

  const restaurantHeroHtml = `
    <div class="hero-content">

      <div class="restaurant-label">
        ${cuisineHtml}
      </div>

      <h1 class="hero-title">
        ${matchingRestaurant.name}
      </h1>

      <p class="hero-description">
        ${matchingRestaurant.description}
      </p>

      <div class="hero-meta">

        <div class="meta-pill rating">
          ★ ${matchingRestaurant.rating.stars}
        </div>

        <div class="meta-pill">
          ${matchingRestaurant.deliveryTime}
        </div>

        <div class="meta-pill">
          ${
            matchingRestaurant.deliveryFee === 0
              ? "Free delivery"
              : `₹${matchingRestaurant.deliveryFee} delivery`
          }
        </div>

        <div class="meta-pill">
          ${
            matchingRestaurant.isOpen
              ? "OPEN NOW"
              : "CLOSED"
          }
        </div>

      </div>

    </div>

    <div class="restaurant-hero-image-wrap">
      <img
        class="restaurant-hero-image"
        src="${matchingRestaurant.image}"
        alt="${matchingRestaurant.name}"
      >
    </div>
  `;

  document.querySelector(".js-restaurant-hero").innerHTML = restaurantHeroHtml;


}

fetchFoodData().then((foodItems) =>{
 renderMenu(foodItems);
})

function renderMenu(foodItems) {
  let menuItemsHtml = '';

  const filteredFoodItems = foodItems.filter(
    foodItem => foodItem.restaurantId === restaurantId
  );

  console.log(filteredFoodItems);

  const categories = [];

filteredFoodItems.forEach((item) => {
  if (!categories.includes(item.category)) {
    categories.push(item.category);
  }
});

 console.log(categories);


 let categoriesHtml = `
    <button class="category-button js-category-button">
    All
  </button>`;



categories.forEach((category) => {
  categoriesHtml += `
    <button class="category-button js-category-button">
      ${category}
    </button>
  `;
});

document.querySelector('.js-category-container').innerHTML = categoriesHtml;



  filteredFoodItems.forEach((foodItem) => {
    menuItemsHtml += `
      <article
        class="menu-item js-menu-item"
        data-food-id="${foodItem.id}"
      >

        <div class="menu-item-content">

          <div class="food-type">
            ${foodItem.isVeg ? 'VEG' : 'NON-VEG'}
          </div>

          <h3 class="menu-item-name">
            ${foodItem.name}
          </h3>

          <div class="menu-item-price">
            ₹${foodItem.pricePaise / 100}
          </div>

          <p class="menu-item-description">
            ${foodItem.description}
          </p>

          <div class="item-badge">
            ★ ${foodItem.rating.stars}
          </div>

        </div>

        <div class="menu-item-image-wrap">

          <img
            class="menu-item-image"
            src="${foodItem.image}"
            alt="${foodItem.name}"
          >

          <button
            class="add-button js-add-button"
            data-food-id="${foodItem.id}"
          >
            ADD
          </button>

        </div>

      </article>
    `;
  });

  document.querySelector('.js-menu-grid').innerHTML = menuItemsHtml;
}

*/