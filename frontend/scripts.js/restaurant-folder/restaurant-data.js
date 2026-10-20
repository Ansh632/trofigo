 let restaurants = [];

export function fetchRestaurantData() {
  const promise = fetch('http://localhost:3000/api/restaurants')
  
  .then((response) => {
      return response.json();
    })
    .then((data) => {
      restaurants = data;
      return restaurants;
    });
      return promise
}

export function fetchRestaurantById(restaurantId) {
  const promise = fetch(
    `http://localhost:3000/api/restaurants/${restaurantId}`
  )
    .then((response) => {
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
    `http://localhost:3000/api/foods?restaurantId=${restaurantId}`
  )
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      foodItems = data;

      return foodItems;
    });

  return promise;
}

export function sendOrderData(orderData) {
  
  const promise = fetch('http://localhost:3000/api/orders',{
    method: 'POST',
    headers: {
      'Content-Type':'application/json'

    },

     body: JSON.stringify(orderData)
  
  }).then((response) => {
      return response.json();
    })
    .then((data) => {
      return data;
    });

  return promise;
  
}
