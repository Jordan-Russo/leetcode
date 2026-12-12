function freqSeq(str, sep) {
  const freqCache = {};
  for(const char of str){
    freqCache[char] = freqCache[char] + 1 || 1;
  }
  const charFreq = [];
  for(const char of str){
    charFreq.push(freqCache[char]);
  }
  return charFreq.join(sep);
}