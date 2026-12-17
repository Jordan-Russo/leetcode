function countArara(n) {
  const ananeCount = n & 1;
  let adakCount = Math.trunc(n / 2);
  const words = [];
  while(adakCount){
    words.push('adak');
    adakCount--;
  }
  if(ananeCount){words.push('anane')}
  return words.join(' ');
}