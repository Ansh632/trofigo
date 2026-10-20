
import { formatCurrency } from "./utils/money.js";

function renderOrderConfirmation() {
  const order = JSON.parse(sessionStorage.getItem('order'));

  if (!order) {
    document.querySelector('.js-order-receipt').innerHTML = `
      <section class="receipt-section">
        <h2>No order found</h2>
        <p>Please place an order first.</p>
      </section>
    `;

    return;
  }

  document.querySelector('.js-order-id').textContent = order.id;

  const customerName = document.querySelector('.js-customer-name');

  if (customerName) {
    customerName.textContent = order.deliveryAddress.name;
  }

  let foodItemsHtml = '';

  order.items.forEach((item) => {
    foodItemsHtml += `
      <div class="food-item">

        <div class="food-number">
          ${item.quantity}×
        </div>

        <div>
          <div class="food-name">
            ${item.name}
          </div>
        </div>

        <div class="food-price">
          ${formatCurrency(item.pricePaise)}
        </div>

      </div>
    `;
  });

  const orderHtml = `
    <section class="receipt-section">

      <div class="section-header">
        <h2>Your order</h2>

        <strong class="js-order-total">
          ${formatCurrency(order.orderTotal)}
        </strong>
      </div>

      <div class="js-order-items">
        ${foodItemsHtml}
      </div>

    </section>


    <section class="receipt-section">

      <div class="info-grid">

        <div class="info-box">

          <div class="info-icon address-icon">
            ●
          </div>

          <div class="info-title">
            DELIVERY ADDRESS
          </div>

          <div class="info-main js-receipt-customer-name"></div>

          <div class="info-sub">
            <span class="js-receipt-address"></span><br>
            <span class="js-receipt-city"></span><br>
            <span class="js-receipt-pincode"></span><br>
            <span class="js-receipt-phone"></span>
          </div>

        </div>


        <div class="info-box">

          <div class="info-icon payment-icon">
            ₹
          </div>

          <div class="info-title">
            PAYMENT
          </div>

          <div class="info-main js-receipt-payment-method"></div>

          <div class="info-sub">
            Payment method selected at checkout.
          </div>

        </div>

      </div>

    </section>


    <section class="receipt-section">

      <div class="bill-heading">
        <h2>Bill summary</h2>
      </div>

      <div class="bill-row">
        <span>Item total</span>
        <span>${formatCurrency(order.subtotal)}</span>
      </div>

      <div class="bill-row">
        <span>Delivery fee</span>
        <span>${formatCurrency(order.deliveryFee)}</span>
      </div>

      <div class="bill-row">
        <span>Packaging fee</span>
        <span>${formatCurrency(order.packagingFee)}</span>
      </div>

      <div class="bill-row">
        <span>Estimated tax</span>
        <span>${formatCurrency(order.estimatedTax)}</span>
      </div>

      <div class="bill-row final">
        <span>Total</span>
        <span>${formatCurrency(order.orderTotal)}</span>
      </div>

    </section>
  `;

  document.querySelector('.js-order-receipt').innerHTML = orderHtml;

  const receipt = document.querySelector('.js-order-receipt');

  receipt.querySelector('.js-receipt-customer-name').textContent =
    order.deliveryAddress.name;

  receipt.querySelector('.js-receipt-address').textContent =
    order.deliveryAddress.address;

  receipt.querySelector('.js-receipt-city').textContent =
    order.deliveryAddress.city;

  receipt.querySelector('.js-receipt-pincode').textContent =
    order.deliveryAddress.pincode;

  receipt.querySelector('.js-receipt-phone').textContent =
    order.deliveryAddress.phone;

  receipt.querySelector('.js-receipt-payment-method').textContent =
    order.paymentMethod;
}

renderOrderConfirmation();
