function getAverageAge(list) {
  if(!list.length){return 0}
  const sum = list.reduce((acc, c) => acc + c.age, 0);
  return Math.round(sum / list.length);
}