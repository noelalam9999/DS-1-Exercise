# Quick Start Guide

Ready to dive in? Follow these simple steps!

## 📋 Steps to Complete the Exercise

### 1️⃣ Start with the Basics
Open `exercise.js` and read through the structure. Notice the three classes:
- `Stack`
- `Queue`
- `HashMap`

### 2️⃣ Implement Stack (Start Here!)
Stack is the easiest. Fill in these methods in order:
1. `constructor()` - Initialize `this.items = []`
2. `push(item)` - Use `this.items.push(item)`
3. `pop()` - Use `return this.items.pop()`
4. `peek()` - Return `this.items[this.items.length - 1]`
5. `isEmpty()` - Return `this.items.length === 0`
6. `size()` - Return `this.items.length`
7. `clear()` - Set `this.items = []`

**Test it:** Run `node test.js` (you'll see Stack tests passing!)

### 3️⃣ Implement Queue
Queue is similar to Stack, but uses different array methods:
1. `constructor()` - Same as Stack
2. `enqueue(item)` - Same as Stack's push
3. `dequeue()` - Use `return this.items.shift()` (removes from front!)
4. `peek()` - Return `this.items[0]` (first item, not last!)
5. `isEmpty()`, `size()`, `clear()` - Same as Stack

**Test it:** Run `node test.js` again

### 4️⃣ Implement HashMap
HashMap is more complex. Take it step by step:

1. `constructor()` - Initialize buckets and count:
```javascript
this.buckets = Array(size).fill(null).map(() => []);
this.count = 0;
```

2. `set(key, value)` - Hash the key, check if exists, update or add:
```javascript
const index = this.hash(key);
const bucket = this.buckets[index];
// Loop through bucket to find or add
```

3. `get(key)` - Hash the key, search the bucket:
```javascript
const index = this.hash(key);
const bucket = this.buckets[index];
// Loop through bucket to find
```

4. `has(key)` - Easiest: `return this.get(key) !== undefined`

5. `delete(key)` - Find and remove with `splice()`

6. `size()` - Return `this.count`

7. `clear()` - Reset buckets and count

8. `keys()` and `values()` - Loop through all buckets

**Test it:** Run `node test.js` one more time

### 5️⃣ Verify Everything Works
```bash
node test.js
```

You should see: `🎉 Congratulations! All tests passed!`

### 6️⃣ See Real Examples
```bash
node examples.js
```

Watch your data structures in action with practical examples!

---

## 🆘 Need Help?

### I'm stuck on Stack or Queue
- Read `GUIDE.md` sections 1 and 2
- Remember: Stack uses `pop()` (removes from end), Queue uses `shift()` (removes from beginning)
- The implementations are almost identical except for pop/dequeue and peek

### I'm stuck on HashMap
- Read `GUIDE.md` section 3 carefully
- The `hash()` function is already written for you
- Remember: Each bucket is an array of `[key, value]` pairs
- Use `bucket[i][0]` for the key, `bucket[i][1]` for the value

### Tests are failing
- Read the test name carefully - it tells you what's wrong
- Add `console.log()` statements in your methods to debug
- Compare your code with hints in `exercise.js`
- As a last resort, peek at `solution.js`

### I want to understand better
- Read the conceptual explanations in `README.md`
- Check out the visualizations in `GUIDE.md`
- Run `examples.js` to see real-world use cases

---

## 🎓 Learning Path

**Beginner Path:**
1. Read `README.md` (10 min)
2. Implement Stack in `exercise.js` (20 min)
3. Implement Queue in `exercise.js` (20 min)
4. Implement HashMap in `exercise.js` (40 min)
5. Run tests until they pass (20 min)

**Total time:** ~2 hours

**Advanced Path:**
1. Try implementing without looking at hints (harder!)
2. After completing, read `GUIDE.md` to understand optimal approaches
3. Run `examples.js` and understand each example
4. Try the challenge questions at the end of `GUIDE.md`

---

## 📝 Quick Reference

### Array Methods You'll Need
```javascript
// Add to end
array.push(item)         // Stack push, Queue enqueue

// Remove from end
array.pop()              // Stack pop (returns item)

// Remove from beginning
array.shift()            // Queue dequeue (returns item)

// Remove at index
array.splice(i, 1)       // HashMap delete

// Access elements
array[0]                 // First element (Queue peek)
array[array.length - 1]  // Last element (Stack peek)
array.length             // Size
```

### Common Patterns

**Stack/Queue:**
```javascript
constructor() {
  this.items = [];
}

isEmpty() {
  return this.items.length === 0;
}

size() {
  return this.items.length;
}
```

**HashMap Bucket Loop:**
```javascript
const index = this.hash(key);
const bucket = this.buckets[index];

for (let i = 0; i < bucket.length; i++) {
  if (bucket[i][0] === key) {
    // Found the key!
    // bucket[i][1] is the value
  }
}
```

---

## ✅ Checklist

- [ ] Read `README.md` for overview
- [ ] Open `exercise.js`
- [ ] Implement Stack class
- [ ] Test Stack (14 tests should pass)
- [ ] Implement Queue class
- [ ] Test Queue (14 more tests should pass)
- [ ] Implement HashMap class
- [ ] Test HashMap (23 more tests should pass)
- [ ] All 51 tests passing!
- [ ] Run `examples.js` to see real applications
- [ ] (Optional) Try challenge questions in `GUIDE.md`
- [ ] (Optional) Explain the code to someone else to solidify understanding

---

## 🚀 Ready? Let's Go!

Open `exercise.js` and start with the Stack constructor. You've got this! 💪

**Remember:** The goal is to learn and understand, not to complete as fast as possible. Take your time!

