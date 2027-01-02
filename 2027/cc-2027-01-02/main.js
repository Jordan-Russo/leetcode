function leastLarger(a,i) {
  const target = a[i];
  let index = -1;
  let value;
  for(let j = 0; j < a.length; j++){
    const curr = a[j];
    if(curr > target){
      if(value === undefined){
        value = curr;
        index = j;
      }else{
        if(curr < value){
          index = j;
          value = curr;
        }
      }
    }
  }
  return index;
}