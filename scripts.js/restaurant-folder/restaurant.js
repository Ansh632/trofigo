import { restaurants } from "./restaurant-data.js";

const url = new URL(window.location.href);
console.log(url);
const restaurantId = url.searchParams.get('id');
console.log(restaurantId);

const matchingRestaurant = restaurants.find(restaurant => restaurant.id === restaurantId);
console.log(matchingRestaurant);
