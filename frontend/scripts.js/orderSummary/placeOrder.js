import { cart } from "../cart.js";
import { userDetails, paymentMethod } from "./delivery-info.js";
import { sendOrderData } from "../restaurant-folder/restaurant-data.js";

export function placeOrder(foodItems) {
  const placeOrderBtn = document.querySelector('.js-place-order-btn');

  placeOrderBtn.addEventListener('click', () => {
    if (!userDetails) {
      alert('Please save your delivery address first.');
      return;
    }

    const orderItems = cart.map((cartItem) => {
      return {
        foodId: cartItem.foodId,
        quantity: cartItem.quantity,
        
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

   // localStorage.setItem('order', JSON.stringify(order));

   // window.location.href = "order-confirmation.html";
     //sendOrderData(orderData);

     sendOrderData(orderData).then((order) => {

    sessionStorage.setItem('order',JSON.stringify(order))
    localStorage.removeItem('cart');
    window.location.href ='order-confirmation.html';

  });
  });

}