function getSubtotal(orderItems) {

  return orderItems.reduce(
    (subtotal, item) => {

      return subtotal +
        (item.pricePaise * item.quantity);

    },
    0
  );

}


function getDeliveryFee(subtotal) {

  // Empty order = no delivery fee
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


function getPackagingFee(subtotal) {

  // Empty order = no packaging fee
  if (subtotal === 0) {
    return 0;
  }

  return 1000;
}


function getEstimatedTax(totalBeforeTax) {

  return Math.round(
    totalBeforeTax * 0.05
  );

}


function getOrderTotal(orderItems) {

  const subtotal =
    getSubtotal(orderItems);


  const deliveryFee =
    getDeliveryFee(subtotal);


  const packagingFee =
    getPackagingFee(subtotal);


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


module.exports = {
  getOrderTotal
};