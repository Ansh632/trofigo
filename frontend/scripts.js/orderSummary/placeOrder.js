
import { cart } from "../cart.js";
import { userDetails, paymentMethod } from "./delivery-info.js";
import { sendOrderData } from "../restaurant-folder/restaurant-data.js";

let isSubmitting = false;

export function placeOrder(foodItems) {
  const placeOrderBtn = document.querySelector('.js-place-order-btn');

  placeOrderBtn.disabled = isSubmitting;

  placeOrderBtn.addEventListener('click', () => {

    if (isSubmitting) {
      return;
    }

    if (!userDetails) {
      alert('Please save your delivery address first.');
      return;
    }

    isSubmitting = true;
    placeOrderBtn.disabled = true;
    placeOrderBtn.textContent = 'Placing your order...';

    const orderItems = cart.map((cartItem) => {
      return {
        foodId: cartItem.foodId,
        quantity: cartItem.quantity
      };
    });

    const orderData = {
      items: orderItems,

      deliveryAddress: {
        name: userDetails.name,
        phone: userDetails.mobileNo,
        address: userDetails.address,
        city: userDetails.city,
        pincode: userDetails.pincode
      },

      paymentMethod: paymentMethod
    };

    sendOrderData(orderData)
      .then((order) => {

        if (
          !order ||
          !order.id ||
          !order.deliveryAddress ||
          !Array.isArray(order.items)
        ) {
          throw new Error('Invalid order confirmation received.');
        }

        sessionStorage.setItem('order', JSON.stringify(order));
        localStorage.removeItem('cart');

        window.location.href = 'order-confirmation.html';

      })
      .catch((error) => {

        console.error('Order submission failed:', error);

        alert('Unable to confirm your order. Please check before trying again.');

        isSubmitting = false;

        const currentButton = document.querySelector('.js-place-order-btn');

        if (currentButton) {
          currentButton.disabled = false;
          currentButton.textContent = 'Place your order';
        }

      });

  });
}
