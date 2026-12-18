function pattern(n){
  const lines = ['1'];
  for(let i = 2; i <= n; i++){
    lines.push(`1${'*'.repeat(i - 1)}${i}`)
  }
  return lines.join('\n');
}