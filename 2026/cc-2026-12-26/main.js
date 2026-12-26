function broken(x){
  let inverse = '';
  for(const bit of x){
    inverse += bit === '1' ? '0' : '1';
  }
  return inverse;
}