/*
export const restaurants = [
  {
    id: 'restaurant-1',
    name: 'FIRECRUST',
    image: 'assets/restaurants/firecrust.png',
    description: 'Wood-fired pizza, pasta & dangerously good garlic bread.',
    cuisines: ['Pizza', 'Italian', 'Pasta'],
    rating: {
      stars: 4.7,
      count: 1280
    },
    deliveryTime: '25–30 min',
    deliveryFee: 30,
    isOpen: true
  },

  {
    id: 'restaurant-2',
    name: 'STACKED.',
    image: 'assets/restaurants/stacked.png',
    description: 'Smash burgers, loaded fries and shakes worth ruining dinner for.',
    cuisines: ['Burgers', 'American', 'Fast Food'],
    rating: {
      stars: 4.5,
      count: 940
    },
    deliveryTime: '20–25 min',
    deliveryFee: 25,
    isOpen: true
  },

  {
    id: 'restaurant-3',
    name: 'BOMBAY BOWL',
    image: 'assets/restaurants/bombay-bowl.png',
    description: 'Biryani, curries and proper Indian comfort food.',
    cuisines: ['Biryani', 'North Indian', 'Curry'],
    rating: {
      stars: 4.8,
      count: 1560
    },
    deliveryTime: '30–35 min',
    deliveryFee: 0,
    isOpen: true
  }
];

*/

/*
export let restaurants = [];

export function fetchRestaurantData() {
  const promise = fetch('http://localhost:3000/api/restaurants');

  return promise
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      restaurants = data;
      return restaurants;
    });
}

*/

/*
let foodItems = [];

export function fetchFoodData() {
  const promise = fetch('http://localhost:8000/api/foods')
    .then((response) => {
      return response.json()
    })
    .then((data) => {
      foodItems = data;
      //console.log(foodItems)
      return foodItems; 
      // this return is going to resolve as its value thus whoever
      //  call this func and tho .then(data) would have this value
     });

return promise;
}
*/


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