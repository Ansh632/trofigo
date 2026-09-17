const http = require('http');
const url = require('url');
const restaurants = require('./data/restaurant.js');
const foodItems = require('./data/food-items.js');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const myUrl = url.parse(req.url, true);

  // GET all restaurants
  if (
    req.method === 'GET' &&
    myUrl.pathname === '/api/restaurants'
  ) {
    res.setHeader('Content-Type', 'application/json');

    res.end(JSON.stringify(restaurants));
    return;
  }

  // GET one restaurant hello
  else if (
    req.method === 'GET' &&
    myUrl.pathname.startsWith('/api/restaurants/')
  ) {
    const restaurantId = myUrl.pathname.split('/')[3];

    const matchingRestaurant = restaurants.find((restaurant) => {
      return restaurant.id === restaurantId;
    });

    if (!matchingRestaurant) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'application/json');

      res.end(JSON.stringify({
        message: 'Restaurant not found'
      }));

      return;
    }

    res.setHeader('Content-Type', 'application/json');

    res.end(JSON.stringify(matchingRestaurant));
    return;
  }

  // GET foods belonging to a restaurant
  else if (
    req.method === 'GET' &&
    myUrl.pathname === '/api/foods'
  ) {
    const restaurantId = myUrl.query.restaurantId;

    const restaurantFoodItems = foodItems.filter((foodItem) => {
      return foodItem.restaurantId === restaurantId;
    });

    res.setHeader('Content-Type', 'application/json');

    res.end(JSON.stringify(restaurantFoodItems));
    return;
  }

  else {
    res.statusCode = 404;
    res.end('Not Found');
  }
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

