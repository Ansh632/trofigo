let restaurants = [];

export function fetchRestaurantData() {
  const promise = fetch('https://trofigo.onrender.com/api/restaurants')
    .then((response) => {

      if (!response.ok) {
        throw new Error(`Failed to fetch restaurants: HTTP ${response.status}`);
      }

      return response.json();
    })
    .then((data) => {
      restaurants = data;
      return restaurants;
    });

  return promise;
}


export function fetchRestaurantById(restaurantId) {
  const promise = fetch(
    `https://trofigo.onrender.com/api/restaurants/${restaurantId}`
  )
    .then((response) => {

      if (!response.ok) {
        throw new Error(`Failed to fetch restaurant: HTTP ${response.status}`);
      }

      return response.json();
    })
    .then((data) => {
      return data;
    });

  return promise;
}


let foodItems = [];

export function fetchFoodData(restaurantId) {
  const promise = fetch(
    `https://trofigo.onrender.com/api/foods?restaurantId=${restaurantId}`
  )
    .then((response) => {

      if (!response.ok) {
        throw new Error(`Failed to fetch food items: HTTP ${response.status}`);
      }

      return response.json();
    })
    .then((data) => {
      foodItems = data;
      return foodItems;
    });

  return promise;
}


export function sendOrderData(orderData) {
  const promise = fetch('https://trofigo.onrender.com/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(orderData)
  })
    .then((response) => {

      if (!response.ok) {
        throw new Error(`Failed to place order: HTTP ${response.status}`);
      }

      return response.json();
    })
    .then((data) => {
      return data;
    });

  return promise;
}
