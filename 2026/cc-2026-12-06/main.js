function houseNumbersSum(inputArray) {
  let sum = 0;
  for(let i = 0; i < inputArray.length; i++){
    if(inputArray[i] === 0){return sum}
    sum += inputArray[i];
  }
}