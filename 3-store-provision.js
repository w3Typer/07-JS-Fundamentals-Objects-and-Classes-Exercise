function printStoreProvision(existingProvisionsArr, newProvisionsArr) {
  let storeProvisions = {};

  for (let i = 0; i < existingProvisionsArr.length; i += 2) {
    let product = existingProvisionsArr[i];
    let quantity = Number(existingProvisionsArr[i + 1]);
    storeProvisions[product] = quantity;
  }

  for (let i = 0; i < newProvisionsArr.length; i += 2) {
    let product = newProvisionsArr[i];
    let quantity = Number(newProvisionsArr[i + 1]);

    if (storeProvisions.hasOwnProperty(product)) {
      storeProvisions[product] += quantity;
    } else {
      storeProvisions[product] = quantity;
    }
  }

  for (let product in storeProvisions) {
    console.log(`${product} -> ${storeProvisions[product]}`);
  }
}

printStoreProvision(
  ['Chips', '5', 'CocaCola', '9', 'Bananas', '14', 'Pasta', '4', 'Beer', '2'],
  ['Flour', '44', 'Oil', '12', 'Pasta', '7', 'Tomatoes', '70', 'Bananas', '30'],
);
// Chips -> 5
// CocaCola -> 9
// Bananas -> 44
// Pasta -> 11
// Beer -> 2
// Flour -> 44
// Oil -> 12
// Tomatoes -> 70

printStoreProvision(
  ['Salt', '2', 'Fanta', '4', 'Apple', '14', 'Water', '4', 'Juice', '5'],
  ['Sugar', '44', 'Oil', '12', 'Apple', '7', 'Tomatoes', '7', 'Bananas', '30'],
);
// Salt -> 2
// Fanta -> 4
// Apple -> 21
// Water -> 4
// Juice -> 5
// Sugar -> 44
// Oil -> 12
// Tomatoes -> 7
// Bananas -> 30
