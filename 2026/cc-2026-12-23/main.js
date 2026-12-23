const whosOnline = (friends) => {
  const friendActivity = {};
  for(let {status, username, lastActivity} of friends){
    if(status === 'online' && lastActivity > 10){status = 'away'}
    friendActivity[status] ??= [];
    friendActivity[status].push(username);
  }
  return friendActivity;
}