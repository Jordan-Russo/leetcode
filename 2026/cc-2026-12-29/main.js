function distancesFromAverage(arr) {
  const average = arr.reduce((acc, c) => acc + c, 0) / arr.length || 0;
  return arr.map(val => Math.round(100 * (average - val))/100);
}