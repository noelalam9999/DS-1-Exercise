/**
 * DATA STRUCTURES EXERCISE
 *
 * Complete the implementations below by filling in the TODO sections.
 * Each data structure has detailed instructions to guide you.
 */

// ============================================================================
// PART 1: STACK (Last In, First Out)
// ============================================================================

/**
 * Stack Implementation
 *
 * A Stack is like a pile of plates - you can only add or remove from the top.
 * This is called LIFO (Last In, First Out).
 *
 * Example:
 *   push(1) -> Stack: [1]
 *   push(2) -> Stack: [1, 2]
 *   push(3) -> Stack: [1, 2, 3]
 *   pop()   -> Returns 3, Stack: [1, 2]
 *   pop()   -> Returns 2, Stack: [1]
 */

class Stack {
  constructor() {
    // TODO: Initialize an empty array to store stack items
    // Hint: Create a property called 'items' and set it to an empty array
  }

  /**
   * Push: Add an item to the top of the stack
   * @param {*} item - The item to add
   */
  push(item) {
    // TODO: Add the item to the end of the items array
    // Hint: Arrays have a built-in method for adding elements to the end
  }

  /**
   * Pop: Remove and return the top item from the stack
   * @returns {*} The top item, or undefined if stack is empty
   */
  pop() {
    // TODO: Remove and return the last item from the items array
    // Hint: Arrays have a built-in method that removes and returns the last element
  }

  /**
   * Peek: View the top item without removing it
   * @returns {*} The top item, or undefined if stack is empty
   */
  peek() {
    // TODO: Return the last item without removing it
    // Hint: Access the last element by index (remember arrays are zero-indexed)
  }

  /**
   * isEmpty: Check if the stack is empty
   * @returns {boolean} True if stack is empty, false otherwise
   */
  isEmpty() {
    // TODO: Return true if the items array has length 0
    // Hint: Check if the array's length property equals zero
  }

  /**
   * size: Get the number of items in the stack
   * @returns {number} The number of items
   */
  size() {
    // TODO: Return the length of the items array
  }

  /**
   * clear: Remove all items from the stack
   */
  clear() {
    // TODO: Reset the items array to an empty array
  }
}

// ============================================================================
// PART 2: QUEUE (First In, First Out)
// ============================================================================

/**
 * Queue Implementation
 *
 * A Queue is like a line at a store - first person in line is first to be served.
 * This is called FIFO (First In, First Out).
 *
 * Example:
 *   enqueue(1) -> Queue: [1]
 *   enqueue(2) -> Queue: [1, 2]
 *   enqueue(3) -> Queue: [1, 2, 3]
 *   dequeue()  -> Returns 1, Queue: [2, 3]
 *   dequeue()  -> Returns 2, Queue: [3]
 */

class Queue {
  constructor() {
    // TODO: Initialize an empty array to store queue items
  }

  /**
   * Enqueue: Add an item to the back of the queue
   * @param {*} item - The item to add
   */
  enqueue(item) {
    // TODO: Add the item to the end of the items array
    // Hint: This operation is the same as Stack's push
  }

  /**
   * Dequeue: Remove and return the front item from the queue
   * @returns {*} The front item, or undefined if queue is empty
   */
  dequeue() {
    // TODO: Remove and return the FIRST item from the items array
    // Hint: Arrays have a method that removes from the beginning (opposite of pop)
  }

  /**
   * Peek: View the front item without removing it
   * @returns {*} The front item, or undefined if queue is empty
   */
  peek() {
    // TODO: Return the first item without removing it
    // Hint: Access the first element by its index position
  }

  /**
   * isEmpty: Check if the queue is empty
   * @returns {boolean} True if queue is empty, false otherwise
   */
  isEmpty() {
    // TODO: Return true if the items array has length 0
  }

  /**
   * size: Get the number of items in the queue
   * @returns {number} The number of items
   */
  size() {
    // TODO: Return the length of the items array
  }

  /**
   * clear: Remove all items from the queue
   */
  clear() {
    // TODO: Reset the items array to an empty array
  }
}

// ============================================================================
// PART 3: HASHMAP (Key-Value Store)
// ============================================================================

/**
 * HashMap Implementation
 *
 * A HashMap stores data as key-value pairs for fast lookup.
 * Think of it like a dictionary - you look up a word (key) to find its definition (value).
 *
 * We'll use a simple array of buckets with a hash function.
 *
 * Example:
 *   set('name', 'Alice')  -> Stores the pair
 *   set('age', 25)        -> Stores another pair
 *   get('name')           -> Returns 'Alice'
 *   get('age')            -> Returns 25
 *   has('name')           -> Returns true
 *   delete('age')         -> Removes the age pair
 */

class HashMap {
  constructor(size = 50) {
    // TODO: Initialize a buckets array with the specified size
    // Fill it with empty arrays (each bucket will store multiple key-value pairs)
    // Hint: Create an array of the given size, then fill each position with an empty array
    // TODO: Initialize a count variable to track number of key-value pairs
    // Hint: Set a count property to zero to track the total number of entries
  }

  /**
   * Hash: Convert a key to an array index
   * This is already implemented for you!
   *
   * @param {string} key - The key to hash
   * @returns {number} An index in the buckets array
   */
  hash(key) {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = (hash + key.charCodeAt(i) * i) % this.buckets.length;
    }
    return hash;
  }

  /**
   * Set: Store a key-value pair
   * @param {string} key - The key
   * @param {*} value - The value to store
   */
  set(key, value) {
    // TODO:
    // 1. Get the bucket index using the hash function
    // 2. Get the bucket at that index
    // 3. Loop through the bucket to see if the key already exists
    // 4. If found, update its value
    // 5. If not found, add a new [key, value] pair to the bucket and increment count
    // Hint: Each bucket is an array of [key, value] pairs. Check bucket[i][0] for the key
  }

  /**
   * Get: Retrieve a value by its key
   * @param {string} key - The key to look up
   * @returns {*} The value, or undefined if key doesn't exist
   */
  get(key) {
    // TODO:
    // 1. Get the bucket index using this.hash(key)
    // 2. Get the bucket at that index
    // 3. Loop through the bucket to find a pair with matching key
    // 4. If found, return the value (pair[1])
    // 5. If not found, return undefined
  }

  /**
   * Has: Check if a key exists in the HashMap
   * @param {string} key - The key to check
   * @returns {boolean} True if key exists, false otherwise
   */
  has(key) {
    // TODO:
    // Check if a key exists in the HashMap
    // Hint: You can reuse the get() method to check if it returns a value
  }

  /**
   * Delete: Remove a key-value pair
   * @param {string} key - The key to remove
   * @returns {boolean} True if the pair was deleted, false if key didn't exist
   */
  delete(key) {
    // TODO:
    // 1. Get the bucket index using the hash function
    // 2. Get the bucket at that index
    // 3. Loop through the bucket to find the pair with matching key
    // 4. If found, remove it from the bucket and decrement count
    // 5. Return true if deleted, false if not found
    // Hint: Arrays have a method to remove elements at a specific index
  }

  /**
   * Size: Get the number of key-value pairs
   * @returns {number} The number of pairs
   */
  size() {
    // TODO: Return the count variable
  }

  /**
   * Clear: Remove all key-value pairs
   */
  clear() {
    // TODO:
    // 1. Reset all buckets to empty arrays
    // 2. Reset count to 0
  }

  /**
   * Keys: Get all keys in the HashMap
   * @returns {Array} Array of all keys
   */
  keys() {
    // TODO:
    // 1. Create an empty array for keys
    // 2. Loop through all buckets
    // 3. For each bucket, loop through its pairs and add each key to the array
    // 4. Return the array of keys
  }

  /**
   * Values: Get all values in the HashMap
   * @returns {Array} Array of all values
   */
  values() {
    // TODO:
    // Similar to keys(), but collect values (pair[1]) instead
  }
}

// ============================================================================
// EXPORTS (for testing)
// ============================================================================

// Don't modify this section
if (typeof module !== "undefined" && module.exports) {
  module.exports = { Stack, Queue, HashMap };
}
