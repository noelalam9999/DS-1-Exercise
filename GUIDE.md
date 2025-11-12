# Step-by-Step Implementation Guide

This guide provides detailed walkthrough for implementing each data structure. Use this if you need extra help understanding the concepts or get stuck on implementation.

---

## Part 1: Stack Implementation

### Step 1: Constructor

The constructor initializes an empty stack. We'll use a simple array to store items.

```javascript
constructor() {
  this.items = [];
}
```

**Why?** Arrays in JavaScript already have methods like `push()` and `pop()` that work perfectly for a stack.

---

### Step 2: Push Method

Add an item to the top of the stack (end of array).

```javascript
push(item) {
  this.items.push(item);
}
```

**Explanation:** JavaScript's `push()` adds an element to the end of an array, which is perfect for our stack's "top".

---

### Step 3: Pop Method

Remove and return the top item from the stack.

```javascript
pop() {
  return this.items.pop();
}
```

**Explanation:** JavaScript's `pop()` removes and returns the last element. If the array is empty, it returns `undefined`.

---

### Step 4: Peek Method

View the top item without removing it.

```javascript
peek() {
  return this.items[this.items.length - 1];
}
```

**Explanation:** Access the last element by using `length - 1` as the index. If empty, this returns `undefined`.

---

### Step 5: isEmpty Method

Check if the stack has no items.

```javascript
isEmpty() {
  return this.items.length === 0;
}
```

**Explanation:** If the array length is 0, the stack is empty.

---

### Step 6: Size Method

Get the number of items in the stack.

```javascript
size() {
  return this.items.length;
}
```

**Explanation:** Simply return the array's length property.

---

### Step 7: Clear Method

Remove all items from the stack.

```javascript
clear() {
  this.items = [];
}
```

**Explanation:** Reset the array to an empty array.

---

## Part 2: Queue Implementation

### Step 1: Constructor

Initialize an empty queue.

```javascript
constructor() {
  this.items = [];
}
```

**Same as Stack!** We'll use an array, but operations will be different.

---

### Step 2: Enqueue Method

Add an item to the back of the queue.

```javascript
enqueue(item) {
  this.items.push(item);
}
```

**Same as Stack's push!** We add to the end.

---

### Step 3: Dequeue Method

Remove and return the front item from the queue.

```javascript
dequeue() {
  return this.items.shift();
}
```

**Key difference from Stack:** We use `shift()` which removes from the BEGINNING of the array, not the end. This gives us FIFO behavior.

---

### Step 4: Peek Method

View the front item without removing it.

```javascript
peek() {
  return this.items[0];
}
```

**Key difference from Stack:** We look at index 0 (first item) instead of the last item.

---

### Steps 5-7: isEmpty, Size, Clear

These are identical to the Stack implementation!

```javascript
isEmpty() {
  return this.items.length === 0;
}

size() {
  return this.items.length;
}

clear() {
  this.items = [];
}
```

---

## Part 3: HashMap Implementation

### Understanding HashMap Basics

A HashMap uses a **hash function** to convert keys into array indices. This allows for fast lookups!

**Example:**
- Key `"name"` → Hash function → Index 5
- Key `"age"` → Hash function → Index 12
- We store the values at these indices

**Collision Handling:**
Sometimes different keys hash to the same index (collision). We handle this by storing an array of key-value pairs at each index (called a "bucket").

---

### Step 1: Constructor

Create an array of empty buckets.

```javascript
constructor(size = 50) {
  this.buckets = Array(size).fill(null).map(() => []);
  this.count = 0;
}
```

**Explanation:**
- Create an array of 50 buckets (you can use any size)
- Each bucket starts as an empty array
- `count` tracks the total number of key-value pairs

---

### Step 2: Hash Function (Provided)

This function converts a key (string) to an index.

```javascript
hash(key) {
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash + key.charCodeAt(i) * i) % this.buckets.length;
  }
  return hash;
}
```

**You don't need to implement this!** Just understand that it takes a string and returns a number (index).

---

### Step 3: Set Method

Store a key-value pair.

```javascript
set(key, value) {
  const index = this.hash(key);
  const bucket = this.buckets[index];
  
  // Check if key already exists
  let found = false;
  for (let i = 0; i < bucket.length; i++) {
    if (bucket[i][0] === key) {
      bucket[i][1] = value;  // Update existing value
      found = true;
      break;
    }
  }
  
  // If not found, add new pair
  if (!found) {
    bucket.push([key, value]);
    this.count++;
  }
}
```

**Step by step:**
1. Hash the key to get bucket index
2. Get the bucket (an array of pairs)
3. Loop through bucket to find if key exists
4. If exists, update the value
5. If not exists, add new `[key, value]` pair and increment count

---

### Step 4: Get Method

Retrieve a value by key.

```javascript
get(key) {
  const index = this.hash(key);
  const bucket = this.buckets[index];
  
  for (let i = 0; i < bucket.length; i++) {
    if (bucket[i][0] === key) {
      return bucket[i][1];  // Return the value
    }
  }
  
  return undefined;  // Key not found
}
```

**Step by step:**
1. Hash the key to get bucket index
2. Get the bucket
3. Loop through bucket to find the key
4. If found, return the value (second element of pair)
5. If not found, return `undefined`

---

### Step 5: Has Method

Check if a key exists.

```javascript
has(key) {
  return this.get(key) !== undefined;
}
```

**Simple approach:** Use the `get()` method. If it returns `undefined`, the key doesn't exist.

**Alternative approach (without using get):**
```javascript
has(key) {
  const index = this.hash(key);
  const bucket = this.buckets[index];
  
  for (let i = 0; i < bucket.length; i++) {
    if (bucket[i][0] === key) {
      return true;
    }
  }
  
  return false;
}
```

---

### Step 6: Delete Method

Remove a key-value pair.

```javascript
delete(key) {
  const index = this.hash(key);
  const bucket = this.buckets[index];
  
  for (let i = 0; i < bucket.length; i++) {
    if (bucket[i][0] === key) {
      bucket.splice(i, 1);  // Remove the pair
      this.count--;
      return true;
    }
  }
  
  return false;  // Key not found
}
```

**Step by step:**
1. Hash the key to get bucket index
2. Get the bucket
3. Loop through bucket to find the key
4. If found, remove it with `splice()`, decrement count, return `true`
5. If not found, return `false`

---

### Step 7: Size Method

Return the number of key-value pairs.

```javascript
size() {
  return this.count;
}
```

**Why we track count:** We could loop through all buckets and count, but that would be slow. Tracking count is O(1).

---

### Step 8: Clear Method

Remove all key-value pairs.

```javascript
clear() {
  this.buckets = Array(this.buckets.length).fill(null).map(() => []);
  this.count = 0;
}
```

**Reset everything:** Create new empty buckets and reset count to 0.

---

### Step 9: Keys Method

Get all keys in the HashMap.

```javascript
keys() {
  const allKeys = [];
  for (let i = 0; i < this.buckets.length; i++) {
    const bucket = this.buckets[i];
    for (let j = 0; j < bucket.length; j++) {
      allKeys.push(bucket[j][0]);  // Push the key (first element)
    }
  }
  return allKeys;
}
```

**Step by step:**
1. Create empty array for keys
2. Loop through all buckets
3. For each bucket, loop through its pairs
4. Push each key (pair[0]) to the array
5. Return the array

---

### Step 10: Values Method

Get all values in the HashMap.

```javascript
values() {
  const allValues = [];
  for (let i = 0; i < this.buckets.length; i++) {
    const bucket = this.buckets[i];
    for (let j = 0; j < bucket.length; j++) {
      allValues.push(bucket[j][1]);  // Push the value (second element)
    }
  }
  return allValues;
}
```

**Same as keys, but push pair[1] instead of pair[0].**

---

## Common Mistakes to Avoid

### Stack & Queue
- ❌ Using the wrong array method (push vs shift vs pop vs unshift)
- ❌ Modifying the array when peeking (should only read)
- ❌ Forgetting to handle empty cases (should return `undefined`)

### HashMap
- ❌ Forgetting to increment/decrement `count`
- ❌ Not handling collisions (multiple keys in same bucket)
- ❌ Comparing the entire pair instead of just the key
- ❌ Using `===` to compare arrays (arrays are objects, use `pair[0] === key`)

---

## Testing Your Code

Run the test file:
```bash
node test.js
```

**Debugging tips:**
1. Start with Stack (easiest)
2. Test each method individually
3. Add `console.log()` statements to see what's happening
4. Compare your output with the expected behavior
5. Check the solution.js if really stuck

---

## Visualization

### Stack Example:
```
push(1)  →  [1]          (top = 1)
push(2)  →  [1, 2]       (top = 2)
push(3)  →  [1, 2, 3]    (top = 3)
pop()    →  [1, 2]       (returns 3)
pop()    →  [1]          (returns 2)
```

### Queue Example:
```
enqueue(1)  →  [1]          (front = 1)
enqueue(2)  →  [1, 2]       (front = 1)
enqueue(3)  →  [1, 2, 3]    (front = 1)
dequeue()   →  [2, 3]       (returns 1)
dequeue()   →  [3]          (returns 2)
```

### HashMap Example:
```
set('a', 10)  →  hash('a') = 5   →  buckets[5] = [['a', 10]]
set('b', 20)  →  hash('b') = 12  →  buckets[12] = [['b', 20]]
set('c', 30)  →  hash('c') = 5   →  buckets[5] = [['a', 10], ['c', 30]]
                                     (collision! both in bucket 5)

get('a')  →  hash('a') = 5  →  search buckets[5]  →  returns 10
get('c')  →  hash('c') = 5  →  search buckets[5]  →  returns 30
```

---

## Challenge Questions (After completing the exercise)

Once you've implemented all three data structures, try these challenges:

1. **Stack:** Implement a function to reverse a string using a Stack
2. **Queue:** Implement a function to check if parentheses are balanced using a Stack
3. **HashMap:** Implement a function to find the first non-repeating character in a string using HashMap

---

Good luck! Remember, understanding is more important than speed. Take your time and enjoy learning! 🎓

