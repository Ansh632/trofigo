const http = require('http');
const url = require('url');
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const pool = require('./db');

const PORT = process.env.PORT || 3000;
const restaurants = require('./data/restaurant.js');
const foodItems = require('./data/food-items.js');

const {getOrderTotal} = require('./order-calculations.js');
const { saveOrder } = require('./save-order.js');


const FRONTEND_ORIGINS = [
  'http://127.0.0.1:5500',
  'http://localhost:5500',
  process.env.FRONTEND_ORIGIN
].filter(Boolean);

// Maximum accepted order request: 64 KB
const MAX_BODY_BYTES = 64 * 1024;


// Send consistent JSON responses
function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;

  res.setHeader(
    'Content-Type',
    'application/json'
  );

  res.end(JSON.stringify(data));
}


// Check that a value is meaningful text
function isFilledText(value) {
  return (
    typeof value === 'string' &&
    value.trim().length > 0
  );
}


const server = http.createServer((req, res) => {

  /*
    CORS
  */

 
const requestOrigin = req.headers.origin;

if (
  requestOrigin &&
  !FRONTEND_ORIGINS.includes(requestOrigin)
) {
  sendJson(res, 403, {
    message: 'Origin not allowed.'
  });

  return;
}

if (
  requestOrigin &&
  FRONTEND_ORIGINS.includes(requestOrigin)
) {
  res.setHeader(
    'Access-Control-Allow-Origin',
    requestOrigin
  );

  res.setHeader('Vary', 'Origin');
}

res.setHeader(
  'Access-Control-Allow-Methods',
  'GET, POST, OPTIONS'
);

res.setHeader(
  'Access-Control-Allow-Headers',
  'Content-Type'
);

if (req.method === 'OPTIONS') {
  res.statusCode = 204;
  res.end();

  return;
}


  const myUrl = url.parse(req.url, true);


  /*
    GET ALL RESTAURANTS
  */

  if (
    req.method === 'GET' &&
    myUrl.pathname === '/api/restaurants'
  ) {
    sendJson(res, 200, restaurants);

    return;
  }


  /*
    GET ONE RESTAURANT
  */

  else if (
    req.method === 'GET' &&
    myUrl.pathname.startsWith('/api/restaurants/')
  ) {
    const restaurantId =
      myUrl.pathname.split('/')[3];

    const matchingRestaurant =
      restaurants.find((restaurant) => {
        return restaurant.id === restaurantId;
      });

    if (!matchingRestaurant) {
      sendJson(res, 404, {
        message: 'Restaurant not found.'
      });

      return;
    }

    sendJson(res, 200, matchingRestaurant);

    return;
  }


  /*
    GET RESTAURANT FOOD ITEMS
  */

  else if (
    req.method === 'GET' &&
    myUrl.pathname === '/api/foods'
  ) {
    const restaurantId =
      myUrl.query.restaurantId;

    const restaurantFoodItems =
      foodItems.filter((foodItem) => {
        return foodItem.restaurantId === restaurantId;
      });

    sendJson(res, 200, restaurantFoodItems);

    return;
  }


  /*
    CREATE ORDER
  */

  else if (
    req.method === 'POST' &&
    myUrl.pathname === '/api/orders'
  ) {

    // Accept JSON request bodies
    const contentType = (
      req.headers['content-type'] || ''
    ).split(';')[0].trim().toLowerCase();

    if (contentType !== 'application/json') {
      sendJson(res, 415, {
        message: 'Content-Type must be application/json.'
      });

      return;
    }


    let body = '';
    let bodyBytes = 0;
    let bodyTooLarge = false;

    req.setEncoding('utf8');

    req.on('data', (chunk) => {
      if (bodyTooLarge) {
        return;
      }

      bodyBytes += Buffer.byteLength(chunk, 'utf8');

      if (bodyBytes > MAX_BODY_BYTES) {
        bodyTooLarge = true;
        body = '';

        return;
      }

      body += chunk;
    });


    req.on('end', async () => {
      if (bodyTooLarge) {
        sendJson(res, 413, {
          message: 'Order request is too large.'
        });

        return;
      }


      /*
        PARSE JSON
      */

      let orderData;

      try {
        orderData = JSON.parse(body);

      } catch (error) {
        sendJson(res, 400, {
          message: 'Invalid JSON request body.'
        });

        return;
      }


      /*
        VALIDATE AND CREATE ORDER
      */

      try {

        // Validate the overall order object
        if (
          !orderData ||
          typeof orderData !== 'object' ||
          Array.isArray(orderData)
        ) {
          sendJson(res, 400, {
            message: 'Invalid order data.'
          });

          return;
        }


        // Validate the items array
        if (
          !Array.isArray(orderData.items) ||
          orderData.items.length === 0 ||
          orderData.items.length > 50
        ) {
          sendJson(res, 400, {
            message: 'Order must contain 1 to 50 items.'
          });

          return;
        }


        /*
          VALIDATE FOOD ITEMS
        */

        const orderItems = [];

        let orderRestaurantId = null;

        const seenFoodIds = new Set();

        for (const item of orderData.items) {
          if (
            !item ||
            typeof item !== 'object' ||
            Array.isArray(item) ||
            !isFilledText(item.foodId)
          ) {
            sendJson(res, 400, {
              message: 'Invalid food item.'
            });

            return;
          }

          if (
            !Number.isInteger(item.quantity) ||
            item.quantity < 1 ||
            item.quantity > 20
          ) {
            sendJson(res, 400, {
              message: 'Quantity must be between 1 and 20.'
            });

            return;
          }

          const matchingFoodItem =
            foodItems.find((foodItem) => {
              return foodItem.id === item.foodId;
            });

          if (!matchingFoodItem) {
            sendJson(res, 400, {
              message: `Invalid food ID: ${item.foodId}`
            });

            return;
          }

          if (seenFoodIds.has(matchingFoodItem.id)) {
            sendJson(res, 400, {
              message: 'Duplicate food items are not allowed.'
            });

            return;
          }

          seenFoodIds.add(matchingFoodItem.id);

          if (orderRestaurantId === null) {
            orderRestaurantId = matchingFoodItem.restaurantId;
          } else if (orderRestaurantId !== matchingFoodItem.restaurantId) {
            sendJson(res, 400, {
              message: 'All food items must belong to the same restaurant.'
            });

            return;
          }

          orderItems.push({
            foodId: matchingFoodItem.id,
            quantity: item.quantity,
            name: matchingFoodItem.name,
            pricePaise: matchingFoodItem.pricePaise
          });
        }


        /*
          VALIDATE DELIVERY ADDRESS
        */

        const deliveryAddress =
          orderData.deliveryAddress;

        if (
          !deliveryAddress ||
          typeof deliveryAddress !== 'object' ||
          Array.isArray(deliveryAddress)
        ) {
          sendJson(res, 400, {
            message: 'Delivery address is required.'
          });

          return;
        }

        const {
          name,
          phone,
          address,
          city,
          pincode
        } = deliveryAddress;

        if (
          !isFilledText(name) ||
          !isFilledText(phone) ||
          !isFilledText(address) ||
          !isFilledText(city) ||
          !isFilledText(pincode)
        ) {
          sendJson(res, 400, {
            message: 'All delivery address fields are required.'
          });

          return;
        }

        const mobilePattern = /^[6-9][0-9]{9}$/;
        const pincodePattern = /^[0-9]{6}$/;

        if (!mobilePattern.test(phone.trim())) {
          sendJson(res, 400, {
            message: 'Invalid mobile number.'
          });

          return;
        }

        if (address.trim().length < 5) {
          sendJson(res, 400, {
            message: 'Delivery address is too short.'
          });

          return;
        }

        if (!pincodePattern.test(pincode.trim())) {
          sendJson(res, 400, {
            message: 'Invalid pincode.'
          });

          return;
        }


        /*
          VALIDATE PAYMENT METHOD
        */

        const allowedPayments = [
          'cash',
          'upi',
          'card'
        ];

        if (
          !allowedPayments.includes(
            orderData.paymentMethod
          )
        ) {
          sendJson(res, 400, {
            message: 'Invalid payment method.'
          });

          return;
        }


        /*
          CREATE TRUSTED ORDER
        */

        const orderTotals =
          getOrderTotal(orderItems);

        const order = {
          id: crypto.randomUUID(),

          items: orderItems,

          deliveryAddress: {
            name: name.trim(),
            phone: phone.trim(),
            address: address.trim(),
            city: city.trim(),
            pincode: pincode.trim()
          },

          paymentMethod: orderData.paymentMethod,

          ...orderTotals,

          status: 'placed',

          placedAt: new Date().toISOString()
        };

        await saveOrder(order);

        sendJson(res, 201, order);

      } catch (error) {
        console.error(
          'Order processing error:',
          error
        );

        if (!res.writableEnded) {
          sendJson(res, 500, {
            message: 'Internal server error.'
          });
        }
      }
    });


    req.on('error', (error) => {
      console.error(
        'Request body error:',
        error
      );

      if (!res.writableEnded) {
        sendJson(res, 400, {
          message: 'Could not read request body.'
        });
      }
    });

    return;
  } 
  else if (
    req.method === 'POST' &&
    myUrl.pathname === '/api/auth/register'
) {

    // 1. Collect incoming request body
    let body = '';

    req.on('data', (chunk) => {
        body += chunk;
    });

    req.on('end', async () => {

        // 2. Check Content-Type
        if (
            !req.headers['content-type']?.includes('application/json')
        ) {
            sendJson(res, 415, {
                message: 'Content-Type must be application/json.'
            });

            return;
        }

     // 1. Parse JSON safely
        let userData;

        try {
            userData = JSON.parse(body);
        } catch (error) {
            sendJson(res, 400, {
                message: 'Invalid JSON format.'
            });

            return;
        }

        // 2. Ensure the parsed data is a JSON object
        if (
            typeof userData !== 'object' ||
            userData === null ||
            Array.isArray(userData)
        ) {
            sendJson(res, 400, {
                message: 'Request body must be a JSON object.'
            });

            return;
        }

        // 3. Extract values
        const { name, email, password } = userData;

        // 4. Your existing field validation
        if (
            !isFilledText(name) ||
            !isFilledText(email) ||
            !isFilledText(password)
        ) {
            sendJson(res, 400, {
                message: 'Name, email and password are required.'
            });

            return;
        }

        // 5. Clean values
        const cleanName = name.trim();
        const cleanEmail = email.trim();

      try {
        // 1. Hash password
        const passwordHash = await bcrypt.hash(cleanPassword, 12);

        // 2. Prepare SQL query
        const sql = `
            INSERT INTO users (
                name,
                email,
                password_hash
            )
            VALUES ($1, $2, $3)
            RETURNING id, name, email, created_at
        `;

        // 3. Prepare values
        const values = [
            cleanName,
            cleanEmail,
            passwordHash
        ];

        // 4. Execute query
        const result = await pool.query(sql, values);

        // 5. Get newly created user
        const newUser = result.rows[0];

        // 6. Send response
        sendJson(res, 201, {
            message: 'Registration successful.',
            user: newUser
        });

    } catch (error) {
        console.error('Registration error:', error);

        sendJson(res, 500, {
            message: 'Something went wrong during registration.'
        });

        return;
    }
        });

}
  /*
    UNKNOWN ROUTE
  */

  else {
    sendJson(res, 404, {
      message: 'Route not found.'
    });
  }

});


server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});