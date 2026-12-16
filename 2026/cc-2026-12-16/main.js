function getStrings(city){
  city = city.toLowerCase();
  const freqCache = {};
  for(const char of city){
    if(char >= 'a' && char <= 'z'){
      freqCache[char] = freqCache[char] + 1 || 1;
    }
  }
  return Object.entries(freqCache).map(
    ([key, value]) => `${key}:${'*'.repeat(value)}`).join(',');
}