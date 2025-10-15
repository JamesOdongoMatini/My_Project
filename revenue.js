function calculateTotalRevenue(sales) {
  return sales.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
}

const salesData = [
  {"item": "Pen", "price": 20, "quantity": 3},
  {"item": "Book", "price": 200, "quantity": 2},
  {"item": "Bag", "price": 800, "quantity": 1}
];

const totalRevenue = calculateTotalRevenue(salesData);
console.log(`Total Revenue: ${totalRevenue}`);

console.log("\nBreakdown:");
salesData.forEach(item => {
  const itemTotal = item.price * item.quantity;
  console.log(`${item.item}: ${item.price} x ${item.quantity} = ${itemTotal}`);
});