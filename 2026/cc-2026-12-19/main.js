function scramble(str, arr) {
  // create a Map using key pairs (key -> number, value -> char)
  const newPositions = new Map();
  for(let i = 0; i < str.length; i++){
    newPositions.set(arr[i], str[i]);
  }
  let result = '';
  for(let i = 0; i < str.length; i++){
    result += newPositions.get(i);
  }
  // return result string
  return result;
};