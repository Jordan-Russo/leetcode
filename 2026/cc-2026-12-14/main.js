function reduce(fraction) {
  let GCD = 1;
  const limit = Math.min(...fraction);
  for(let i = 1; i <= limit; i++){
    const isDivisible = fraction.every(value => value % i === 0);
    if(isDivisible){GCD = i}
  }
  return fraction.map(value => value / GCD);
}