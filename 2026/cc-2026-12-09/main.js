function covfefe(str){
  const hasTarget = str.includes('coverage');
  return hasTarget ? str.replaceAll('coverage', 'covfefe') : str + ' covfefe';
}