function calcType(a, b, res) {
  const operations = {
    addition: a + b,
    subtraction: a - b,
    multiplication: a * b,
    division: a / b
  };
  for(const operation in operations){
    if(operations[operation] === res){return operation}
  }
}