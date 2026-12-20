class Dictionary {
  constructor() {
    this.book = {};
  }
  
  newEntry(key, value) {
    this.book[key] = value;
  }
  
  look(key) {
    return this.book[key] || `Can\'t find entry for ${key}`;
  }
}