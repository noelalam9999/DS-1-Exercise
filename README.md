# Data Structures Exercise: Stack, Queue, and HashMap

Welcome to this hands-on data structures exercise! In this tutorial, you'll learn how to implement three fundamental data structures from scratch using JavaScript classes.

## 🚀 Quick Start

**First time here?** Start with `QUICKSTART.md` for a step-by-step guide!

```bash
# Test your implementations
npm test
# or
node test.js

# See practical examples
npm run examples
# or
node examples.js
```

## What You'll Learn

1. **Stack** - A Last-In-First-Out (LIFO) data structure
2. **Queue** - A First-In-First-Out (FIFO) data structure
3. **HashMap** - A key-value pair data structure with O(1) average lookup time

## Getting Started

### 📁 Files Overview

| File | Description | When to Use |
|------|-------------|-------------|
| **`QUICKSTART.md`** | Step-by-step beginner guide | 👉 **START HERE!** |
| **`exercise.js`** | Your workspace with TODOs | Write your code here |
| **`test.js`** | Automated test suite (51 tests) | Run to check your work |
| **`solution.js`** | Complete reference solutions | Check when stuck |
| **`GUIDE.md`** | Detailed implementation guide | Need extra help |
| **`examples.js`** | Real-world practical examples | See data structures in action |
| **`README.md`** | This file - project overview | General information |

### How to Work Through This Exercise

1. Open `exercise.js`
2. Read the instructions for each data structure
3. Implement the methods marked with `// TODO`
4. Test your implementation by running: `node test.js`
5. Compare with `solution.js` if you get stuck

## Data Structure Overview

### Stack (LIFO - Last In, First Out)

Think of a stack like a pile of plates. You can only add or remove plates from the top.

**Real-world uses:**
- Browser history (back button)
- Undo/Redo functionality
- Function call stack in programming

**Key Operations:**
- `push(item)` - Add item to top
- `pop()` - Remove and return top item
- `peek()` - View top item without removing
- `isEmpty()` - Check if stack is empty
- `size()` - Get number of items

### Queue (FIFO - First In, First Out)

Think of a queue like a line at a store. The first person in line is the first to be served.

**Real-world uses:**
- Print job scheduling
- Message queues
- Breadth-first search in graphs

**Key Operations:**
- `enqueue(item)` - Add item to back
- `dequeue()` - Remove and return front item
- `peek()` - View front item without removing
- `isEmpty()` - Check if queue is empty
- `size()` - Get number of items

### HashMap (Key-Value Store)

A HashMap stores data as key-value pairs with fast lookup times.

**Real-world uses:**
- Caching
- Database indexing
- Counting frequencies

**Key Operations:**
- `set(key, value)` - Store a key-value pair
- `get(key)` - Retrieve value by key
- `has(key)` - Check if key exists
- `delete(key)` - Remove a key-value pair
- `size()` - Get number of pairs

## Tips

- Start with Stack (it's the simplest!)
- Don't worry about performance optimization initially
- Test each method as you implement it
- Try to understand WHY each data structure works the way it does

## Good Luck!

Remember: The goal is understanding, not perfection. Take your time and enjoy the learning process! 🚀

