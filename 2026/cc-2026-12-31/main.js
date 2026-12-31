function ghostBusters(building) {
  const ghostFreeString = building.replaceAll(' ', '');
  const hasGhosts = ghostFreeString !== building;
  return hasGhosts ? ghostFreeString : 'You just wanted my autograph didn\'t you?'
}