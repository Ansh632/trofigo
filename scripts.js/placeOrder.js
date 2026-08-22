import { userDetails } from "./orderSummary/delivery-info.js";



 export function placeOrder() {
    const placeOrderBtn = document.querySelector('.js-place-order-btn');
  placeOrderBtn.addEventListener('click', () => {
      const order = {
    name: userDetails.name,
    mobileNo: userDetails.mobileNo,
    address: userDetails.address,
    city: userDetails.city,
    pincode: userDetails.pincode
  };
 console.log(order);
  });
 
}