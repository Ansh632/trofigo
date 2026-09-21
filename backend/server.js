// Import Node.js built-in HTTP module
const http = require('http');

// Import Node.js URL module
const url = require('url');

// Import restaurant data
const restaurants = require('./data/restaurant.js');

// Import food item data
const foodItems = require('./data/food-items.js');
// import all calculation required for order
const {getOrderTotal} = require('./order-calculation.js');

const crypto = require('crypto');
// Create the HTTP server
const server = http.createServer((req, res) => {

  // ==================================================
  // CORS HEADERS
  // ==================================================

  // Allow requests from any frontend origin
  res.setHeader(
    'Access-Control-Allow-Origin',
    '*'
  );

  // Tell the browser which HTTP methods are allowed
  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET, POST, OPTIONS'
  );

  // Tell the browser which request headers are allowed
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type'
  );


  // ==================================================
  // CORS PREFLIGHT REQUEST
  // ==================================================

  // Browser may send an OPTIONS request before
  // sending the actual request
  if (req.method === 'OPTIONS') {

    // 204 means request succeeded with no response body
    res.statusCode = 204;

    // Finish the response
    res.end();

    // Stop executing the rest of the server code
    return;
  }


  // Parse the incoming URL
  // true also parses query parameters into an object
  const myUrl = url.parse(req.url, true);


  // ==================================================
  // GET ALL RESTAURANTS
  // GET /api/restaurants
  // ==================================================

  if (
    req.method === 'GET' &&
    myUrl.pathname === '/api/restaurants'
  ) {

    // Tell the client that the response contains JSON
    res.setHeader(
      'Content-Type',
      'application/json'
    );

    // Convert restaurants array to JSON and send it
    res.end(
      JSON.stringify(restaurants)
    );

    // Stop executing the remaining route checks
    return;
  }


  // ==================================================
  // GET ONE RESTAURANT
  // GET /api/restaurants/:id
  // ==================================================

  else if (
    req.method === 'GET' &&
    myUrl.pathname.startsWith('/api/restaurants/')
  ) {

    // Example:
    // /api/restaurants/restaurant-1
    //
    // split('/') gives:
    // ['', 'api', 'restaurants', 'restaurant-1']
    //
    // index 3 contains the restaurant ID
    const restaurantId =
      myUrl.pathname.split('/')[3];


    // Search for the restaurant with the matching ID
    const matchingRestaurant =
      restaurants.find((restaurant) => {

        // find() stops when this condition becomes true
        return restaurant.id === restaurantId;

      });


    // If no restaurant was found
    if (!matchingRestaurant) {

      // Set HTTP status to 404
      res.statusCode = 404;

      // Tell the client the response contains JSON
      res.setHeader(
        'Content-Type',
        'application/json'
      );

      // Send an error message
      res.end(
        JSON.stringify({
          message: 'Restaurant not found'
        })
      );

      // Stop executing this request
      return;
    }


    // Tell the client the response contains JSON
    res.setHeader(
      'Content-Type',
      'application/json'
    );

    // Send the matching restaurant
    res.end(
      JSON.stringify(matchingRestaurant)
    );

    // Stop executing the remaining route checks
    return;
  }


  // ==================================================
  // GET FOODS BELONGING TO A RESTAURANT
  // GET /api/foods?restaurantId=restaurant-1
  // ==================================================

  else if (
    req.method === 'GET' &&
    myUrl.pathname === '/api/foods'
  ) {

    // Read restaurantId from the query parameters
    const restaurantId =
      myUrl.query.restaurantId;


    // Keep only food items belonging to that restaurant
    const restaurantFoodItems =
      foodItems.filter((foodItem) => {

        // filter() keeps the food item when this is true
        return foodItem.restaurantId === restaurantId;

      });


    // Tell the client the response contains JSON
    res.setHeader(
      'Content-Type',
      'application/json'
    );

    // Send the filtered food items
    res.end(
      JSON.stringify(restaurantFoodItems)
    );

    // Stop executing the remaining route checks
    return;
  }


  // ==================================================
  // POST NEW ORDER
  // POST /api/orders
  // ==================================================

  else if (req.method === 'POST' && myUrl.pathname === '/api/orders')  {

  // This variable will collect the complete request body.
  // The frontend sent orderData as JSON using JSON.stringify().
  let body = '';


  // 'data' fires whenever some request-body data becomes
  // available through the req stream.
  // The body may arrive in one chunk or multiple chunks.
  req.on('data', (chunk) => {

    // Add the current chunk onto everything
    // we have already received.
    body += chunk;

  });


  // 'end' fires when Node knows that the complete
  // request body has finished arriving.
  req.on('end', () => {

    // body is currently a JSON string.
    // Convert it back into a normal JavaScript object.
    const orderData =
      JSON.parse(body);


    // The frontend only sent foodId and quantity.
    // We now create a new trusted orderItems array.
    const orderItems =
      orderData.items.map((item) => {


        // Find the real food inside our backend food data
        // using the foodId sent by the frontend.
        const matchingFoodItem =
          foodItems.find((foodItem) => {

            return item.foodId ===
              foodItem.id;

          });


        // Create the version of the item that will
        // actually be stored inside the final order.
        //
        // foodId and quantity come from the customer's choice.
        // name and price come from our trusted backend data.
        return {

          foodId:
            item.foodId,

          quantity:
            item.quantity,

          name:
            matchingFoodItem.name,

          pricePaise:
            matchingFoodItem.pricePaise

        };

      });


    // Calculate the trusted subtotal, fees, tax,
    // and final total using the orderItems we just created.
    //
    // This returns an object containing:
    // subtotal, deliveryFee, packagingFee,
    // totalBeforeTax, estimatedTax and orderTotal.
    const orderTotals =
      getOrderTotal(orderItems);


    // Create the final order object.
    // This is the actual order that our backend creates.
    const order = {


      // Generate a unique ID for this order.
      // The backend controls the order ID instead
      // of trusting the frontend to create one.
      id:
        crypto.randomUUID(),


      // Store our trusted orderItems array.
      items:
        orderItems,


      // The delivery address was entered by the customer,
      // so take it from the received orderData.
      deliveryAddress:
        orderData.deliveryAddress,


      // The payment method was also selected
      // by the customer on the frontend.
      paymentMethod:
        orderData.paymentMethod,


      // Spread all calculated total properties
      // directly into the order object.
      //
      // For example:
      // subtotal
      // deliveryFee
      // packagingFee
      // totalBeforeTax
      // estimatedTax
      // orderTotal
      ...orderTotals,


      // New orders start with the status "placed".
      // The backend controls order status.
      status:
        'placed',


      // Store the exact time the backend created the order.
      // toISOString() gives us a standard date/time string.
      placedAt:
        new Date().toISOString()

    };


    // 201 means "Created".
    // It tells the frontend that a new resource
    // (our order) was successfully created.
    res.statusCode = 201;


    // Tell the frontend that the response body
    // we are sending back contains JSON.
    res.setHeader(
      'Content-Type',
      'application/json'
    );


    // order is currently a JavaScript object.
    //
    // Convert it into JSON and send it
    // back to the frontend as the HTTP response body.
    res.end(
      JSON.stringify(order)
    );

  });


  // We have matched POST /api/orders and registered
  // everything needed to handle its request body.
  //
  // Stop the main server request handler from
  // continuing into any later route-handling code.
  return;
}

  // ==================================================
  // ROUTE NOT FOUND
  // ==================================================

  else {

    // No route above matched the request
    res.statusCode = 404;

    // Send a simple 404 response
    res.end('Not Found');

  }

});


// ==================================================
// START SERVER
// ==================================================

// Start listening for requests on port 3000
server.listen(3000, () => {

  // Runs once the server has successfully started
  console.log(
    'Server running on http://localhost:3000'
  );

});