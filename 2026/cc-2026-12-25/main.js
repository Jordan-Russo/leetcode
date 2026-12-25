function timeCorrect(timestring) {
  // covering nullish inputs
  if(!timestring){return timestring}
  
  const times = timestring?.split(':')?.map(Number);
  if(times.length !== 3 || times.some(value => isNaN(value))){
    return null;
  }
  // covering inputs that don't split properly as null
  // covering invalid times
  let [hours, minutes, seconds] = times;
  if(seconds >= 60){
    minutes++;
    seconds %= 60;
  }
  if(minutes >= 60){
    hours++;
    minutes %= 60;
  }
  hours %= 24;
  [hours, minutes, seconds] = [hours, minutes, seconds].map(time => String(time).padStart(2, '0'));
  return `${hours}:${minutes}:${seconds}`
}