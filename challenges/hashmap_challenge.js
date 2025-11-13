class HashMap {
    constructor(size = 5) {
      this.buckets = new Array(size).fill(null).map(() => []);
      this.size = size;
      this.count = 0;
    }
  
    // Create a simple hash from the key
    hash(key) {
      let hashValue = 0;
      for (let i = 0; i < key.length; i++) {
        hashValue += key.charCodeAt(i);
      }
      return hashValue % this.size;
    }
  
    // Add or update a key-value pair
    set(key, value) {
      const index = this.hash(key);
      const bucket = this.buckets[index];
  
      for (let pair of bucket) {
        if (pair[0] === key) {
          pair[1] = value;
          return;
        }
      }
  
      bucket.push([key, value]);
      this.count++;
  
      // Check load factor and rehash if needed
      if (this.count / this.size > 0.7) {
        this.rehash();
      }
    }
  
    // Get value by key
    get(key) {
      const index = this.hash(key);
      const bucket = this.buckets[index];
  
      for (let pair of bucket) {
        if (pair[0] === key) {
          return pair[1];
        }
      }
  
      return undefined;
    }
  
    // Rehash: double the size and move items
    rehash() {
      const oldBuckets = this.buckets;
      this.size = this.size * 2;
      this.buckets = new Array(this.size).fill(null).map(() => []);
      this.count = 0;
  
      for (let bucket of oldBuckets) {
        for (let [key, value] of bucket) {
          this.set(key, value);
        }
      }
    }
  }
  
  // Count word frequencies
  function countWordFrequencies(text) {
    const map = new HashMap();
    const words = text.toLowerCase().match(/\b\w+\b/g);
  
    for (let word of words) {
      const count = map.get(word) || 0;
      map.set(word, count + 1);
    }
  
    return map;
  }
  
  // Example
  const text = "The quick brown fox jumps over the lazy dog. The dog was very lazy.";
  const wordMap = countWordFrequencies(text);
  
  // Print results
  for (let bucket of wordMap.buckets) {
    for (let [word, count] of bucket) {
      console.log(word, ":", count);
    }
  }