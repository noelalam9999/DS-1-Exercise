/**
 * PRACTICAL EXAMPLES
 * 
 * Real-world examples of using Stack, Queue, and HashMap
 * Run this file after completing your implementations: node examples.js
 */

const { Stack, Queue, HashMap } = require('./solution.js'); // Change to './exercise.js' to test yours

console.log('📚 DATA STRUCTURES: PRACTICAL EXAMPLES\n');

// ============================================================================
// STACK EXAMPLES
// ============================================================================

console.log('='.repeat(60));
console.log('STACK EXAMPLES (Last In, First Out)');
console.log('='.repeat(60) + '\n');

// Example 1: Browser History
console.log('Example 1: Browser History\n');
const browserHistory = new Stack();

function visitPage(url) {
  browserHistory.push(url);
  console.log(`Visited: ${url}`);
}

function goBack() {
  const currentPage = browserHistory.pop();
  console.log(`Going back from: ${currentPage}`);
  if (!browserHistory.isEmpty()) {
    console.log(`Now on: ${browserHistory.peek()}`);
  } else {
    console.log('No more history!');
  }
}

visitPage('google.com');
visitPage('github.com');
visitPage('stackoverflow.com');
console.log('');
goBack(); // Back to github.com
goBack(); // Back to google.com
console.log('');

// Example 2: Undo/Redo Functionality
console.log('Example 2: Text Editor Undo\n');
const undoStack = new Stack();

function typeText(text) {
  undoStack.push(text);
  console.log(`Typed: "${text}"`);
}

function undo() {
  const lastAction = undoStack.pop();
  console.log(`Undo: Removed "${lastAction}"`);
}

typeText('Hello');
typeText(' World');
typeText('!');
console.log('');
undo(); // Remove '!'
undo(); // Remove ' World'
console.log('');

// Example 3: Parentheses Matching
console.log('Example 3: Check Balanced Parentheses\n');

function isBalanced(expression) {
  const stack = new Stack();
  const pairs = {
    ')': '(',
    ']': '[',
    '}': '{'
  };
  
  for (let char of expression) {
    if (char === '(' || char === '[' || char === '{') {
      stack.push(char);
    } else if (char === ')' || char === ']' || char === '}') {
      if (stack.isEmpty() || stack.pop() !== pairs[char]) {
        return false;
      }
    }
  }
  
  return stack.isEmpty();
}

const test1 = '(a + b) * [c - d]';
const test2 = '(a + b] * [c - d)';
console.log(`"${test1}" is balanced: ${isBalanced(test1)}`);
console.log(`"${test2}" is balanced: ${isBalanced(test2)}`);
console.log('');


// ============================================================================
// QUEUE EXAMPLES
// ============================================================================

console.log('\n' + '='.repeat(60));
console.log('QUEUE EXAMPLES (First In, First Out)');
console.log('='.repeat(60) + '\n');

// Example 1: Print Queue
console.log('Example 1: Print Queue\n');
const printQueue = new Queue();

function addPrintJob(document) {
  printQueue.enqueue(document);
  console.log(`Added to print queue: ${document}`);
}

function printNext() {
  if (!printQueue.isEmpty()) {
    const doc = printQueue.dequeue();
    console.log(`Printing: ${doc}...`);
  } else {
    console.log('No documents in queue!');
  }
}

addPrintJob('Document1.pdf');
addPrintJob('Photo.jpg');
addPrintJob('Report.docx');
console.log('');
printNext(); // Prints Document1.pdf
printNext(); // Prints Photo.jpg
console.log(`Next in queue: ${printQueue.peek()}`);
console.log('');

// Example 2: Customer Service Queue
console.log('Example 2: Customer Service Queue\n');
const serviceQueue = new Queue();

function customerArrives(name) {
  serviceQueue.enqueue({ name, time: new Date().toLocaleTimeString() });
  console.log(`${name} joined the queue at ${new Date().toLocaleTimeString()}`);
}

function serveNextCustomer() {
  if (!serviceQueue.isEmpty()) {
    const customer = serviceQueue.dequeue();
    console.log(`Now serving: ${customer.name} (joined at ${customer.time})`);
  } else {
    console.log('No customers waiting!');
  }
}

customerArrives('Alice');
customerArrives('Bob');
customerArrives('Charlie');
console.log('');
serveNextCustomer(); // Serve Alice
serveNextCustomer(); // Serve Bob
console.log(`Queue size: ${serviceQueue.size()}`);
console.log('');

// Example 3: Breadth-First Search (BFS)
console.log('Example 3: Finding Path in a Graph (BFS)\n');

function findPath(graph, start, end) {
  const queue = new Queue();
  const visited = new Set();
  
  queue.enqueue([start]);
  visited.add(start);
  
  while (!queue.isEmpty()) {
    const path = queue.dequeue();
    const node = path[path.length - 1];
    
    if (node === end) {
      return path;
    }
    
    for (let neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.enqueue([...path, neighbor]);
      }
    }
  }
  
  return null;
}

const graph = {
  'A': ['B', 'C'],
  'B': ['A', 'D', 'E'],
  'C': ['A', 'F'],
  'D': ['B'],
  'E': ['B', 'F'],
  'F': ['C', 'E']
};

const path = findPath(graph, 'A', 'F');
console.log(`Path from A to F: ${path.join(' → ')}`);
console.log('');


// ============================================================================
// HASHMAP EXAMPLES
// ============================================================================

console.log('\n' + '='.repeat(60));
console.log('HASHMAP EXAMPLES (Key-Value Pairs)');
console.log('='.repeat(60) + '\n');

// Example 1: Phone Book
console.log('Example 1: Phone Book\n');
const phoneBook = new HashMap();

phoneBook.set('Alice', '555-1234');
phoneBook.set('Bob', '555-5678');
phoneBook.set('Charlie', '555-9012');

console.log(`Alice's number: ${phoneBook.get('Alice')}`);
console.log(`Bob's number: ${phoneBook.get('Bob')}`);
console.log(`Does Charlie exist? ${phoneBook.has('Charlie')}`);
console.log(`Does David exist? ${phoneBook.has('David')}`);
console.log('');

// Example 2: Word Frequency Counter
console.log('Example 2: Count Word Frequency\n');

function countWords(text) {
  const wordCount = new HashMap();
  const words = text.toLowerCase().match(/\w+/g);
  
  for (let word of words) {
    const count = wordCount.get(word) || 0;
    wordCount.set(word, count + 1);
  }
  
  return wordCount;
}

const text = 'The quick brown fox jumps over the lazy dog. The dog was very lazy.';
const wordCount = countWords(text);

console.log(`Text: "${text}"\n`);
console.log('Word frequencies:');
for (let word of wordCount.keys()) {
  console.log(`  "${word}": ${wordCount.get(word)}`);
}
console.log('');

// Example 3: Cache System
console.log('Example 3: Simple Cache\n');

class Cache {
  constructor(maxSize = 100) {
    this.cache = new HashMap();
    this.maxSize = maxSize;
  }
  
  get(key) {
    if (this.cache.has(key)) {
      console.log(`Cache HIT: ${key}`);
      return this.cache.get(key);
    } else {
      console.log(`Cache MISS: ${key}`);
      return null;
    }
  }
  
  set(key, value) {
    if (this.cache.size() >= this.maxSize && !this.cache.has(key)) {
      console.log('Cache full! Would need to evict oldest entry.');
      return;
    }
    this.cache.set(key, value);
    console.log(`Cached: ${key}`);
  }
  
  size() {
    return this.cache.size();
  }
}

const cache = new Cache(3);
cache.set('page1', 'Page 1 content');
cache.set('page2', 'Page 2 content');
cache.get('page1'); // Cache hit
cache.get('page3'); // Cache miss
console.log('');

// Example 4: Two Sum Problem (Leetcode style)
console.log('Example 4: Two Sum Problem\n');

function twoSum(nums, target) {
  const map = new HashMap();
  
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement.toString())) {
      return [map.get(complement.toString()), i];
    }
    map.set(nums[i].toString(), i);
  }
  
  return null;
}

const numbers = [2, 7, 11, 15];
const target = 9;
const indices = twoSum(numbers, target);
console.log(`Array: [${numbers.join(', ')}]`);
console.log(`Target: ${target}`);
console.log(`Indices: [${indices.join(', ')}] (${numbers[indices[0]]} + ${numbers[indices[1]]} = ${target})`);
console.log('');


// ============================================================================
// COMBINED EXAMPLE
// ============================================================================

console.log('\n' + '='.repeat(60));
console.log('COMBINED EXAMPLE: Task Manager');
console.log('='.repeat(60) + '\n');

class TaskManager {
  constructor() {
    this.tasks = new HashMap(); // Store tasks by ID
    this.taskQueue = new Queue(); // Queue of pending tasks
    this.completedStack = new Stack(); // Stack of completed tasks (for undo)
    this.idCounter = 1;
  }
  
  addTask(description) {
    const id = `task${this.idCounter++}`;
    const task = { id, description, status: 'pending' };
    this.tasks.set(id, task);
    this.taskQueue.enqueue(id);
    console.log(`✓ Added task: ${description} (ID: ${id})`);
  }
  
  processNext() {
    if (this.taskQueue.isEmpty()) {
      console.log('No pending tasks!');
      return;
    }
    
    const taskId = this.taskQueue.dequeue();
    const task = this.tasks.get(taskId);
    task.status = 'completed';
    this.completedStack.push(taskId);
    console.log(`✓ Completed task: ${task.description}`);
  }
  
  undoLast() {
    if (this.completedStack.isEmpty()) {
      console.log('Nothing to undo!');
      return;
    }
    
    const taskId = this.completedStack.pop();
    const task = this.tasks.get(taskId);
    task.status = 'pending';
    this.taskQueue.enqueue(taskId);
    console.log(`↶ Undone task: ${task.description}`);
  }
  
  showStatus() {
    console.log(`\nTasks status: ${this.tasks.size()} total, ${this.taskQueue.size()} pending, ${this.completedStack.size()} completed`);
  }
}

const taskManager = new TaskManager();
taskManager.addTask('Write code');
taskManager.addTask('Test code');
taskManager.addTask('Deploy code');
taskManager.showStatus();
console.log('');
taskManager.processNext(); // Complete: Write code
taskManager.processNext(); // Complete: Test code
taskManager.showStatus();
console.log('');
taskManager.undoLast(); // Undo: Test code
taskManager.showStatus();
console.log('');


console.log('\n' + '='.repeat(60));
console.log('🎉 Examples complete! Now you understand how these');
console.log('   data structures are used in real applications!');
console.log('='.repeat(60));

