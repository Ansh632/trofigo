export function getTotalCartQuantity(cart) {

  return cart.reduce(
    (total, cartItem) => {

      return total +
        cartItem.quantity;

    },
    0
  );

}



export function getSubtotal(
  cart,
  foodItems
) {

  return cart.reduce(
    (subtotal, cartItem) => {


      const matchingFoodItem =
        foodItems.find(
          (foodItem) => {

            return cartItem.foodId ===
              foodItem.id;

          }
        );


      return subtotal +
        matchingFoodItem.pricePaise *
        cartItem.quantity;

    },
    0
  );

}



export function getDeliveryFee(
  subtotal
) {

  // Empty cart = no delivery fee

  if (subtotal === 0) {

    return 0;

  }


  if (subtotal < 30000) {

    return 4000;

  }


  if (subtotal < 60000) {

    return 2500;

  }


  return 0;
}



export function getPackagingFee(
  subtotal
) {

  // Empty cart = no packaging fee

  if (subtotal === 0) {

    return 0;

  }


  return 1000;
}



export function getEstimatedTax(
  totalBeforeTax
) {

  return Math.round(
    totalBeforeTax * 0.05
  );

}



export function getOrderTotal(
  cart,
  foodItems
) {

  const subtotal =
    getSubtotal(
      cart,
      foodItems
    );


  const deliveryFee =
    getDeliveryFee(
      subtotal
    );


  const packagingFee =
    getPackagingFee(
      subtotal
    );


  const totalBeforeTax =
    subtotal +
    deliveryFee +
    packagingFee;


  const estimatedTax =
    getEstimatedTax(
      totalBeforeTax
    );


  const orderTotal =
    totalBeforeTax +
    estimatedTax;


  return {

    subtotal,

    deliveryFee,

    packagingFee,

    totalBeforeTax,

    estimatedTax,

    orderTotal

  };
}