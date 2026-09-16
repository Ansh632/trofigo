const http = require('http');
const url = require('url');
const restaurants = require('./data/restaurant.js');
const foodItems = require('./data/food-items.js');


const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const myUrl = url.parse(req.url, true);

  if (req.method === 'GET' && myUrl.pathname === '/api/restaurants') {
    res.setHeader('Content-Type', 'application/json');

    res.end(JSON.stringify(restaurants));
    return;
  }

  else if (req.method === 'GET' && myUrl.pathname === '/api/foods') {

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