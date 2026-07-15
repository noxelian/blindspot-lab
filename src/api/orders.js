export const createOrder = (database, input) => {
  const order = {
    id: `order_${database.orders.length + 1}`,
    requestId: input.requestId,
    userId: input.userId,
    amountCents: input.amountCents,
  };

  database.orders.push(order);
  return {ok: true, order};
};
