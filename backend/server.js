const http = require('http');
const url = require('url');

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
    name: 'STACKED',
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

const foodItems = [

  // =========================
  // FIRECRUST
  // restaurant-1
  // =========================

  {
    id: 'food-1',
    restaurantId: 'restaurant-1',
    name: 'Margherita Pizza',
    image: 'images/food/margherita-pizza.jpg',
    description: 'Classic tomato sauce, mozzarella and fresh basil.',
    pricePaise: 29900,
    category: 'Pizza',
    isVeg: true,
    rating: {
      stars: 4.6,
      count: 320
    }
  },

  {
    id: 'food-2',
    restaurantId: 'restaurant-1',
    name: 'Farmhouse Pizza',
    image: 'images/food/farmhouse-pizza.jpg',
    description: 'Onion, capsicum, mushroom and sweet corn over mozzarella.',
    pricePaise: 39900,
    category: 'Pizza',
    isVeg: true,
    rating: {
      stars: 4.7,
      count: 285
    }
  },

  {
    id: 'food-3',
    restaurantId: 'restaurant-1',
    name: 'Pepperoni Pizza',
    image: 'images/food/pepperoni-pizza.jpg',
    description: 'Mozzarella, tomato sauce and spicy pepperoni.',
    pricePaise: 44900,
    category: 'Pizza',
    isVeg: false,
    rating: {
      stars: 4.8,
      count: 410
    }
  },

  {
    id: 'food-4',
    restaurantId: 'restaurant-1',
    name: 'BBQ Chicken Pizza',
    image: 'images/food/bbq-chicken-pizza.jpg',
    description: 'Smoky barbecue chicken, onion, mozzarella and herbs.',
    pricePaise: 46900,
    category: 'Pizza',
    isVeg: false,
    rating: {
      stars: 4.7,
      count: 245
    }
  },

  {
    id: 'food-5',
    restaurantId: 'restaurant-1',
    name: 'Creamy Alfredo Pasta',
    image: 'images/food/alfredo-pasta.jpg',
    description: 'Pasta tossed in creamy garlic and parmesan sauce.',
    pricePaise: 32900,
    category: 'Pasta',
    isVeg: true,
    rating: {
      stars: 4.5,
      count: 190
    }
  },

  {
    id: 'food-6',
    restaurantId: 'restaurant-1',
    name: 'Arrabbiata Pasta',
    image: 'images/food/arrabbiata-pasta.jpg',
    description: 'Pasta in a spicy tomato, garlic and chilli sauce.',
    pricePaise: 30900,
    category: 'Pasta',
    isVeg: true,
    rating: {
      stars: 4.4,
      count: 175
    }
  },

  {
    id: 'food-7',
    restaurantId: 'restaurant-1',
    name: 'Chicken Alfredo Pasta',
    image: 'images/food/chicken-alfredo-pasta.jpg',
    description: 'Creamy parmesan pasta with seasoned grilled chicken.',
    pricePaise: 38900,
    category: 'Pasta',
    isVeg: false,
    rating: {
      stars: 4.7,
      count: 215
    }
  },

  {
    id: 'food-8',
    restaurantId: 'restaurant-1',
    name: 'Garlic Bread',
    image: 'images/food/garlic-bread.jpg',
    description: 'Toasted bread with garlic butter and herbs.',
    pricePaise: 15900,
    category: 'Sides',
    isVeg: true,
    rating: {
      stars: 4.4,
      count: 220
    }
  },

  {
    id: 'food-9',
    restaurantId: 'restaurant-1',
    name: 'Cheesy Breadsticks',
    image: 'images/food/cheesy-breadsticks.jpg',
    description: 'Soft breadsticks baked with mozzarella and garlic butter.',
    pricePaise: 19900,
    category: 'Sides',
    isVeg: true,
    rating: {
      stars: 4.6,
      count: 185
    }
  },


  // =========================
  // STACKED.
  // restaurant-2
  // =========================

  {
    id: 'food-10',
    restaurantId: 'restaurant-2',
    name: 'Classic Smash Burger',
    image: 'images/food/classic-smash-burger.jpg',
    description: 'Smash patty, cheese, lettuce and house sauce.',
    pricePaise: 24900,
    category: 'Burgers',
    isVeg: false,
    rating: {
      stars: 4.7,
      count: 380
    }
  },

  {
    id: 'food-11',
    restaurantId: 'restaurant-2',
    name: 'Double Cheese Burger',
    image: 'images/food/double-cheese-burger.jpg',
    description: 'Two smash patties, double cheese and caramelized onions.',
    pricePaise: 34900,
    category: 'Burgers',
    isVeg: false,
    rating: {
      stars: 4.8,
      count: 460
    }
  },

  {
    id: 'food-12',
    restaurantId: 'restaurant-2',
    name: 'Crispy Veg Burger',
    image: 'images/food/crispy-veg-burger.jpg',
    description: 'Crispy vegetable patty with lettuce and burger sauce.',
    pricePaise: 21900,
    category: 'Burgers',
    isVeg: true,
    rating: {
      stars: 4.4,
      count: 205
    }
  },

  {
    id: 'food-13',
    restaurantId: 'restaurant-2',
    name: 'Spicy Chicken Burger',
    image: 'images/food/spicy-chicken-burger.jpg',
    description: 'Crispy chicken, spicy sauce, lettuce and pickles.',
    pricePaise: 29900,
    category: 'Burgers',
    isVeg: false,
    rating: {
      stars: 4.7,
      count: 330
    }
  },

  {
    id: 'food-14',
    restaurantId: 'restaurant-2',
    name: 'Loaded Cheese Fries',
    image: 'images/food/loaded-cheese-fries.jpg',
    description: 'Crispy fries topped with cheese sauce and jalapeños.',
    pricePaise: 18900,
    category: 'Sides',
    isVeg: true,
    rating: {
      stars: 4.6,
      count: 270
    }
  },

  {
    id: 'food-15',
    restaurantId: 'restaurant-2',
    name: 'Peri Peri Fries',
    image: 'images/food/peri-peri-fries.jpg',
    description: 'Crispy fries tossed in spicy peri peri seasoning.',
    pricePaise: 14900,
    category: 'Sides',
    isVeg: true,
    rating: {
      stars: 4.5,
      count: 240
    }
  },

  {
    id: 'food-16',
    restaurantId: 'restaurant-2',
    name: 'Chicken Tenders',
    image: 'images/food/chicken-tenders.jpg',
    description: 'Crispy chicken strips served with house dipping sauce.',
    pricePaise: 25900,
    category: 'Sides',
    isVeg: false,
    rating: {
      stars: 4.7,
      count: 295
    }
  },

  {
    id: 'food-17',
    restaurantId: 'restaurant-2',
    name: 'Chocolate Shake',
    image: 'images/food/chocolate-shake.jpg',
    description: 'Thick chocolate milkshake topped with chocolate sauce.',
    pricePaise: 17900,
    category: 'Drinks',
    isVeg: true,
    rating: {
      stars: 4.5,
      count: 165
    }
  },

  {
    id: 'food-18',
    restaurantId: 'restaurant-2',
    name: 'Strawberry Shake',
    image: 'images/food/strawberry-shake.jpg',
    description: 'Creamy strawberry milkshake blended until thick and smooth.',
    pricePaise: 17900,
    category: 'Drinks',
    isVeg: true,
    rating: {
      stars: 4.4,
      count: 140
    }
  },


  // =========================
  // BOMBAY BOWL
  // restaurant-3
  // =========================

  {
    id: 'food-19',
    restaurantId: 'restaurant-3',
    name: 'Chicken Biryani',
    image: 'images/food/chicken-biryani.jpg',
    description: 'Fragrant basmati rice layered with spiced chicken.',
    pricePaise: 34900,
    category: 'Biryani',
    isVeg: false,
    rating: {
      stars: 4.8,
      count: 520
    }
  },

  {
    id: 'food-20',
    restaurantId: 'restaurant-3',
    name: 'Paneer Biryani',
    image: 'images/food/paneer-biryani.jpg',
    description: 'Basmati rice cooked with paneer, spices and herbs.',
    pricePaise: 29900,
    category: 'Biryani',
    isVeg: true,
    rating: {
      stars: 4.6,
      count: 310
    }
  },

  {
    id: 'food-21',
    restaurantId: 'restaurant-3',
    name: 'Mutton Biryani',
    image: 'images/food/mutton-biryani.jpg',
    description: 'Slow-cooked mutton layered with aromatic basmati rice.',
    pricePaise: 42900,
    category: 'Biryani',
    isVeg: false,
    rating: {
      stars: 4.9,
      count: 445
    }
  },

  {
    id: 'food-22',
    restaurantId: 'restaurant-3',
    name: 'Butter Chicken',
    image: 'images/food/butter-chicken.jpg',
    description: 'Chicken cooked in a rich tomato and butter gravy.',
    pricePaise: 37900,
    category: 'Curry',
    isVeg: false,
    rating: {
      stars: 4.9,
      count: 610
    }
  },

  {
    id: 'food-23',
    restaurantId: 'restaurant-3',
    name: 'Paneer Butter Masala',
    image: 'images/food/paneer-butter-masala.jpg',
    description: 'Paneer cooked in a creamy tomato and butter gravy.',
    pricePaise: 32900,
    category: 'Curry',
    isVeg: true,
    rating: {
      stars: 4.7,
      count: 390
    }
  },

  {
    id: 'food-24',
    restaurantId: 'restaurant-3',
    name: 'Dal Makhani',
    image: 'images/food/dal-makhani.jpg',
    description: 'Slow-cooked black lentils finished with butter and cream.',
    pricePaise: 26900,
    category: 'Curry',
    isVeg: true,
    rating: {
      stars: 4.7,
      count: 355
    }
  },

  {
    id: 'food-25',
    restaurantId: 'restaurant-3',
    name: 'Chicken Tikka Masala',
    image: 'images/food/chicken-tikka-masala.jpg',
    description: 'Grilled chicken pieces in a rich spiced tomato gravy.',
    pricePaise: 38900,
    category: 'Curry',
    isVeg: false,
    rating: {
      stars: 4.8,
      count: 470
    }
  },

  {
    id: 'food-26',
    restaurantId: 'restaurant-3',
    name: 'Garlic Naan',
    image: 'images/food/garlic-naan.jpg',
    description: 'Soft naan topped with garlic, butter and coriander.',
    pricePaise: 7900,
    category: 'Breads',
    isVeg: true,
    rating: {
      stars: 4.6,
      count: 280
    }
  },

  {
    id: 'food-27',
    restaurantId: 'restaurant-3',
    name: 'Butter Naan',
    image: 'images/food/butter-naan.jpg',
    description: 'Soft tandoor-baked naan brushed generously with butter.',
    pricePaise: 6900,
    category: 'Breads',
    isVeg: true,
    rating: {
      stars: 4.5,
      count: 240
    }
  }

];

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