const http = require('http');


const restaurants = [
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

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin','*');

  if (req.method === 'GET' && req.url === '/api/restaurants') {
    res.setHeader('Content-Type', 'application/json');

    res.end(JSON.stringify(restaurants));
    return;

  }

});

server.listen(8000);