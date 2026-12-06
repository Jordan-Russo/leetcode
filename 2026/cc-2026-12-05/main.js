function oddOnesOut(nums) {
  const booleanEvenParityCache = {};
  for(const num of nums){
    if(num in booleanEvenParityCache === false){booleanEvenParityCache[num] = true}
    booleanEvenParityCache[num] = !booleanEvenParityCache[num]; 
  }
  return nums.filter(num => booleanEvenParityCache[num]);
}