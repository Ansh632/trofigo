export const cart =
  JSON.parse(localStorage.getItem('cart')) || [];


export function handleAddTocart(event, restaurantId) {

  const button =
    event.target.closest('.js-add-button');


  if (button) {

    const quantity = 1;

    const foodId =
      button.dataset.foodId;


    addToCart(
      foodId,
      quantity,
      restaurantId
    );


    updateCartCount();
  }
}



export function addToCart(
  foodId,
  quantity,
  restaurantId
) {

  /*
    Checkout currently loads food data
    using one restaurantId.

    So one cart belongs to one restaurant.
  */
  if (
    cart.length > 0 &&
    cart[0].restaurantId !== restaurantId
  ) {

    alert(
      'Please finish your current restaurant order first.'
    );

    return;
  }


  const matchingItem = cart.find(
    cartItem =>
      cartItem.foodId === foodId
  );


  if (matchingItem) {

    // Already in cart → increase quantity
    matchingItem.quantity += quantity;

  } else {

    // Not in cart → add it
    cart.push({

      foodId: foodId,

      quantity: quantity,

      restaurantId: restaurantId

    });

  }


  localStorage.setItem(
    'cart',
    JSON.stringify(cart)
  );
}



export function updateCartCount() {

  let totalCartQuantity = 0;


  cart.forEach((cartItem) => {

    totalCartQuantity +=
      cartItem.quantity;

  });


  const cartCount =
    document.querySelector('.js-cart-count');


  if (cartCount) {

    cartCount.innerHTML =
      totalCartQuantity;

  }


  const floatingCartCount =
    document.querySelector(
      '.js-floating-cart-count'
    );


  if (floatingCartCount) {

    floatingCartCount.innerHTML =
      `${totalCartQuantity} items`;

  }
}