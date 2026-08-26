// This JavaScript file is linked to index.html.
const orderButton = document.getElementById('orderButton');
const orderMessage = document.getElementById('orderMessage');

// The click is an event. The code uses variables, data types and operators.
orderButton.addEventListener('click', function () {
  const customerName = document.getElementById('customerName').value.trim(); // string
  const drink = document.getElementById('drink');
  const quantity = Number(document.getElementById('quantity').value); // number
  const price = Number(drink.value);
  const total = price * quantity; // multiplication operator
  const isValid = customerName !== '' && quantity > 0; // boolean

  if (isValid) {
    const drinkName = drink.options[drink.selectedIndex].text.split(' — ')[0];
    
        // --- New discount feature ---
    // discount: 10% off the total, only when 3 or more drinks are ordered
    const discount = quantity >= 3 ? total * 0.10 : 0;
    // finalTotal: what the customer actually pays after the discount
    const finalTotal = total - discount;

        orderMessage.textContent = `Thank you, ${customerName}! You ordered ${quantity} ${drinkName}. ` +
      `Original total: K${total.toFixed(2)}. Discount: K${discount.toFixed(2)}. Final total: K${finalTotal.toFixed(2)}.`;
 
    console.log(`New order: ${customerName}, qty ${quantity}, total K${total.toFixed(2)}, ` +
      `discount K${discount.toFixed(2)}, final K${finalTotal.toFixed(2)}`); // console output
  } else {
    orderMessage.textContent = 'Please enter your name and a quantity of at least 1.';
  }
});
