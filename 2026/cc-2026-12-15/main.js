function seqlist(first, c, l) {
  const sequence = [first];
  for(let i = 1; i < l; i++){
    sequence.push(sequence[sequence.length - 1] + c)
  }
  return sequence
}