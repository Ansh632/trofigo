import { cart } from "./cart.js"
import { foodItems } from "./food-data-order/food-data.js";
import { userDetails , paymentMethod} from "./orderSummary/delivery-info.js";
import { getOrderTotal } from "./orderSummary/order-calculations.js";

 export function placeOrder() {
    const placeOrderBtn = document.querySelector('.js-place-order-btn');
  placeOrderBtn.addEventListener('click', () => {

    const orderItems = cart.map((cartItem) => {
      const matchingFoodItem = foodItems.find(foodItem => cartItem.foodId === foodItem.id);
       return {
    foodId: cartItem.foodId,
    quantity: cartItem.quantity,
    name: matchingFoodItem.name,
    pricePaise: matchingFoodItem.pricePaise
      };

    })
    
    const order = {
  id: crypto.randomUUID(),

  items:orderItems,

  deliveryAddress: {
    name: userDetails.name,
    phone: userDetails.mobileNo,
    address: userDetails.address,
    city: userDetails.city,
    pincode: userDetails.pincode
  },

  paymentMethod: paymentMethod,

  ...getOrderTotal(cart),

  status: "placed",

  placedAt:new Date().toISOString()
};
 
 localStorage.setItem('order',JSON.stringify(order));
 window.location.href = "order-confirmation.html";
  });
 
}