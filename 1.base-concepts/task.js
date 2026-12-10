"use strict"
function solveEquation(a, b, c) {
  const discriminant = b ** 2 - 4 * a * c;

  if (discriminant < 0) {
    return [];
  }

  if (discriminant === 0) {
    const root = -b / (2 * a);
    return [root];
  }

  const sqrtD = Math.sqrt(discriminant);
  const root1 = (-b + sqrtD) / (2 * a);
  const root2 = (-b - sqrtD) / (2 * a);

  return [root1, root2];
}

function calculateTotalMortgage(percent, contribution, amount, countMonths) {
  
  const monthlyPercent = (percent / 100) / 12;

  const creditBody = amount - contribution;

  if (creditBody <= 0) {
    return 0;
  }

  const monthlyPayment =
    creditBody * (monthlyPercent + (monthlyPercent / (((1 + monthlyPercent) ** countMonths) - 1)));

  const totalAmount = monthlyPayment * countMonths + contribution;

  return Number(totalAmount.toFixed(2));
}

console.log(calculateTotalMortgage(10, 0, 50000, 12));     // 52749.53
console.log(calculateTotalMortgage(10, 1000, 50000, 12));  // 51694.54
console.log(calculateTotalMortgage(10, 0, 20000, 24));     // 22149.56
console.log(calculateTotalMortgage(10, 1000, 20000, 24));  // 21042.09
console.log(calculateTotalMortgage(10, 20000, 20000, 24)); // 0
console.log(calculateTotalMortgage(10, 0, 10000, 36));     // 11616.19
console.log(calculateTotalMortgage(15, 0, 10000, 36));     // 12479.52