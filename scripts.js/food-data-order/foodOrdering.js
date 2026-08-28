import { foodItems ,loadFoodItemsGrid} from "./food-data.js";
import { handleAddTocart, updateCartCount} from "../cart.js";

loadFoodItemsGrid(renderedFoodItems);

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
        <span>${item.rating.stars} ★</span>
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
  data-food-id="${item.id}">
  Add to Cart
</button>

    </div>
  `;
});

document.querySelector('.food-container-grid').innerHTML = foodItemHtml;
updateCartCount();

document.querySelector('.js-food-list-container')
  .addEventListener('click', (event) => { 
    handleAddTocart(event);
 
});

}
  
