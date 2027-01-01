function solve(arr){
  const sorted = [...arr].sort((a,b) => b - a);
  const result = [];
  const half = Math.trunc(arr.length / 2);
  for(let i = 0; i < half; i++){
    result.push(sorted[i], sorted[sorted.length - 1 - i]);
  }
  // odd parity length
  if(arr.length & 1){
    result.push(sorted[half]);
  }
  return result;
};