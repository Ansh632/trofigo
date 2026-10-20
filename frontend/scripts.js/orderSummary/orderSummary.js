import {
  cart
} from "../cart.js";

import {
  formatCurrency
} from "../utils/money.js";

import {
  getTotalCartQuantity,
  getOrderTotal
} from "./order-calculations.js";

import {
  placeOrder
} from "./placeOrder.js";

export function renderOrderSummary(
  foodItems
) {

  const totalCartQuantity =
    getTotalCartQuantity(
      cart
    );


  const {

    subtotal,

    deliveryFee,

    packagingFee,

    totalBeforeTax,

    estimatedTax,

    orderTotal

  } = getOrderTotal(
    cart,
    foodItems
  );


  const orderSummaryHtml = `
    <aside class="order-summary">

      <h2 class="summary-title">
        Order Summary
      </h2>


      <div class="summary-row">

        <span>
          Items (${totalCartQuantity}):
        </span>

        <span>
          ${formatCurrency(subtotal)}
        </span>

      </div>


      <div class="summary-row">

        <span>
          Delivery fee:
        </span>

        <span>
          ${formatCurrency(deliveryFee)}
        </span>

      </div>


      <div class="summary-row">

        <span>
          Packaging fee:
        </span>

        <span>
          ${formatCurrency(packagingFee)}
        </span>

      </div>


      <div class="summary-row subtotal">

        <span>
          Total before tax:
        </span>

        <span>
          ${formatCurrency(totalBeforeTax)}
        </span>

      </div>


      <div class="summary-row">

        <span>
          Estimated tax:
        </span>

        <span>
          ${formatCurrency(estimatedTax)}
        </span>

      </div>


      <div class="summary-row total">

        <span>
          Order total:
        </span>

        <span>
          ${formatCurrency(orderTotal)}
        </span>

      </div>


      <button
        class="place-order-button js-place-order-btn"
      >
        Place your order
      </button>


      <div class="secure-message">
        🔒 Your payment information is secure.
      </div>

    </aside>
  `;


  document.querySelector(
    ".js-order-summary"
  ).innerHTML =
    orderSummaryHtml;


  placeOrder(
    foodItems
  );
}
