import {
  cart
} from "../cart.js";

import {
  userDetails,
  paymentMethod
} from "./delivery-info.js";

import {
  getOrderTotal
} from "./order-calculations.js";



export function placeOrder(
  foodItems
) {

  const placeOrderBtn =
    document.querySelector(
      '.js-place-order-btn'
    );


  placeOrderBtn.addEventListener(
    'click',
    () => {


      /*
        userDetails only gets created
        after the address form is saved.

        Without this check,
        userDetails.name would crash.
      */

      if (!userDetails) {

        alert(
          'Please save your delivery address first.'
        );

        return;

      }



      const orderItems =
        cart.map(
          (cartItem) => {


            const matchingFoodItem =
              foodItems.find(
                foodItem =>
                  cartItem.foodId ===
                  foodItem.id
              );


            return {

              foodId:
                cartItem.foodId,

              quantity:
                cartItem.quantity,

              name:
                matchingFoodItem.name,

              pricePaise:
                matchingFoodItem.pricePaise

            };

          }
        );



      const order = {

        id:
          crypto.randomUUID(),


        items:
          orderItems,


        deliveryAddress: {

          name:
            userDetails.name,

          phone:
            userDetails.mobileNo,

          address:
            userDetails.address,

          city:
            userDetails.city,

          pincode:
            userDetails.pincode

        },


        paymentMethod:
          paymentMethod,


        ...getOrderTotal(
          cart,
          foodItems
        ),


        status:
          "placed",


        placedAt:
          new Date().toISOString()

      };


      localStorage.setItem(
        'order',
        JSON.stringify(order)
      );


      window.location.href =
        "order-confirmation.html";

    }
  );

}