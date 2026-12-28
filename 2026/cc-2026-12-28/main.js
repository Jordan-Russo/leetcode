function makeValley(arr) {
  if(!arr.length){return arr}
  const half = Math.trunc(arr.length / 2);
  const sorted = arr.sort((a, b) => b - a);
  const result = new Array(arr.length);
  for(let i = 0; i < half; i++){
    result[i] = sorted[2 * i];
    result[result.length - 1 - i] = sorted[2 * i + 1];
  }
  result[half] = sorted[sorted.length - 1];
  return result;
}