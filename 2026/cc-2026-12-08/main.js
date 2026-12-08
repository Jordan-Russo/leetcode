function listToArray(list) {
  const array = [];
  let currNode = list;
  while(currNode){
    array.push(currNode.value);
    currNode = currNode.next;
  }
  return array;
}