import {
  formatCurrency
} from "./utils/money.js";

function renderOrderConfirmation() {

  const order =
    JSON.parse(
      localStorage.getItem('order')
    );


  if (!order) {

    document.querySelector(
      '.js-order-receipt'
    ).innerHTML = `

      <section class="receipt-section">

        <h2>
          No order found
        </h2>

        <p>
          Please place an order first.
        </p>

      </section>
    `;


    return;
  }



  document.querySelector(
    '.js-order-id'
  ).textContent =
    order.id;



  const customerName =
    document.querySelector(
      '.js-customer-name'
    );


  if (customerName) {

    customerName.textContent =
      order.deliveryAddress.name;

  }



  let foodItemsHtml = '';



  order.items.forEach(
    (item) => {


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

            ${formatCurrency(
              item.pricePaise
            )}

          </div>

        </div>
      `;

    }
  );



  const orderHtml = `
    <section class="receipt-section">

      <div class="section-header">

        <h2>
          Your order
        </h2>


        <strong class="js-order-total">

          ${formatCurrency(
            order.orderTotal
          )}

        </strong>

      </div>


      <div class="js-order-items">

        ${foodItemsHtml}

      </div>

    </section>



    <!-- DELIVERY + PAYMENT -->

    <section class="receipt-section">

      <div class="info-grid">


        <!-- ADDRESS -->

        <div class="info-box">

          <div class="info-icon address-icon">
            ●
          </div>


          <div class="info-title">
            DELIVERY ADDRESS
          </div>


          <div class="info-main">

            ${order.deliveryAddress.name}

          </div>


          <div class="info-sub">

            ${order.deliveryAddress.address}<br>

            ${order.deliveryAddress.city}<br>

            ${order.deliveryAddress.pincode}<br>

            ${order.deliveryAddress.phone}

          </div>

        </div>



        <!-- PAYMENT -->

        <div class="info-box">

          <div class="info-icon payment-icon">
            ₹
          </div>


          <div class="info-title">
            PAYMENT
          </div>


          <div class="info-main">

            ${order.paymentMethod}

          </div>


          <div class="info-sub">

            Payment method selected at checkout.

          </div>

        </div>

      </div>

    </section>



    <!-- BILL -->

    <section class="receipt-section">

      <div class="bill-heading">

        <h2>
          Bill summary
        </h2>

      </div>


      <div class="bill-row">

        <span>
          Item total
        </span>

        <span>

          ${formatCurrency(
            order.subtotal
          )}

        </span>

      </div>


      <div class="bill-row">

        <span>
          Delivery fee
        </span>

        <span>

          ${formatCurrency(
            order.deliveryFee
          )}

        </span>

      </div>


      <div class="bill-row">

        <span>
          Packaging fee
        </span>

        <span>

          ${formatCurrency(
            order.packagingFee
          )}

        </span>

      </div>


      <div class="bill-row">

        <span>
          Estimated tax
        </span>

        <span>

          ${formatCurrency(
            order.estimatedTax
          )}

        </span>

      </div>


      <div class="bill-row final">

        <span>
          Total
        </span>

        <span>

          ${formatCurrency(
            order.orderTotal
          )}

        </span>

      </div>

    </section>
  `;



  document.querySelector(
    '.js-order-receipt'
  ).innerHTML =
    orderHtml;
}



renderOrderConfirmation();