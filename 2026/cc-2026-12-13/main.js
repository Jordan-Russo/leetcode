function brightest(colors){
  let maxBrightness = -1;
  let maxHex;
  for(const hex of colors){
    const currBrightness = brightness(hex);
    if(currBrightness > maxBrightness){
      maxBrightness = currBrightness;
      maxHex = hex;
    }
  }
  return maxHex;
}
function brightness(hex){
  let max = 0;
  for(let i = 1; i < hex.length; i += 2){
    const section = hex.slice(i, i + 2);
    const num = parseInt(section, 16);
    max = Math.max(num, max);
  }
  return max;
}