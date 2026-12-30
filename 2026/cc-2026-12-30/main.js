function numbersWithDigitInside(x, d) {
  let count = 0;
  let sum = 0;
  let product = 0;
  for(let i = 1; i <= x; i++){
    const hasMatch = hasDigitMatch(i, d);
    if(hasMatch){
      count++;
      sum += i;
      product = product * i || i;
    }
  }
  return [count, sum, product];
}
function hasDigitMatch(value, digitTarget){
  let matchFound = false;
  while(value !== 0){
    const digit = value % 10;
    if(digit === digitTarget){
      matchFound = true
      break;
    }
    value = Math.trunc(value / 10);
  }
  return matchFound;
}