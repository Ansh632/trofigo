import { restaurants } from "./restaurant-data.js";

const url = new URL(window.location.href);
console.log(url);

const restaurantId = url.searchParams.get("id");
console.log(restaurantId);

const matchingRestaurant = restaurants.find(
  restaurant => restaurant.id === restaurantId
);

console.log(matchingRestaurant);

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

  document.querySelector(".js-restaurant-hero").innerHTML =
    restaurantHeroHtml;
}

renderRestaurantHero();