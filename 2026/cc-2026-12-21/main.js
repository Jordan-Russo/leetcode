function crossProduct (vector1, vector2) {
  console.log(vector1, vector2);
  if(vector1?.length !== 3 || vector2?.length !== 3){
    throw 'Arguments are not 3D vectors!';
  }
  const [a1, a2, a3] = vector1;
  const [b1, b2, b3] = vector2;
  // actually calculate and return it
  return [a2*b3-a3*b2, a3*b1-a1*b3, a1*b2-a2*b1];
}

function crossProduct (vector1, vector2) {
  if(vector1?.length !== 3 || vector2?.length !== 3){
    throw 'Arguments are not 3D vectors!';
  }
  const [a1, a2, a3] = vector1;
  const [b1, b2, b3] = vector2;
  // actually calculate and return it
  return [a2*b3-a3*b2, a3*b1-a1*b3, a1*b2-a2*b1];
}