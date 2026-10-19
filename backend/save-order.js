
const pool = require('./db.js');


async function saveOrder(order) {

  const client = await pool.connect();

  try {

    // Start the database transaction
    await client.query('BEGIN');


    /*
      SAVE ORDER DETAILS
    */

    await client.query(
      `INSERT INTO orders (
        id,
        delivery_address,
        payment_method,
        subtotal,
        delivery_fee,
        packaging_fee,
        total_before_tax,
        estimated_tax,
        order_total,
        status,
        placed_at
      )
      VALUES (
        $1, $2, $3, $4, $5, $6,
        $7, $8, $9, $10, $11
      )`,
      [
        order.id,
        JSON.stringify(order.deliveryAddress),
        order.paymentMethod,
        order.subtotal,
        order.deliveryFee,
        order.packagingFee,
        order.totalBeforeTax,
        order.estimatedTax,
        order.orderTotal,
        order.status,
        order.placedAt
      ]
    );


    /*
      SAVE ORDER FOOD ITEMS
    */

    for (const item of order.items) {

      await client.query(
        `INSERT INTO order_items (
          order_id,
          food_id,
          name,
          quantity,
          price_paise
        )
        VALUES ($1, $2, $3, $4, $5)`,
        [
          order.id,
          item.foodId,
          item.name,
          item.quantity,
          item.pricePaise
        ]
      );

    }


    // Make all inserts permanent
    await client.query('COMMIT');

  } catch (error) {

    // Undo all changes in this transaction
    try {
      await client.query('ROLLBACK');
    } catch (rollbackError) {
      console.error(
        'Transaction rollback failed:',
        rollbackError
      );
    }

    // Pass the original error to the caller
    throw error;

  } finally {

    // Return the connection to the pool
    client.release();

  }

}


module.exports = {
  saveOrder
};
