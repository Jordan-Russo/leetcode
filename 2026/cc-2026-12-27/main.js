function orderFood(list) {
  const mealFreqCount = {};
  for(const {meal} of list){
    mealFreqCount[meal] = mealFreqCount[meal] + 1 || 1;
  }
  return mealFreqCount;
}