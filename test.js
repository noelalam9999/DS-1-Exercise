/**
 * DATA STRUCTURES TEST FILE
 * 
 * Run this file to test your implementations: node test.js
 * 
 * You can test against either your exercise file or the solution file.
 */

// Change this to './solution.js' to test the reference solution
const { Stack, Queue, HashMap } = require('./exercise.js');

// Test utilities
let testsRun = 0;
let testsPassed = 0;

function assert(condition, testName) {
  testsRun++;
  if (condition) {
    testsPassed++;
    console.log(`✓ ${testName}`);
  } else {
    console.log(`✗ ${testName}`);
  }
}

function testSection(name) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`  ${name}`);
  console.log('='.repeat(60));
}

function printResults() {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`  RESULTS: ${testsPassed}/${testsRun} tests passed`);
  if (testsPassed === testsRun) {
    console.log(`  🎉 Congratulations! All tests passed!`);
  } else {
    console.log(`  Keep working on it! You're ${Math.round(testsPassed/testsRun*100)}% there!`);
  }
  console.log('='.repeat(60));
}


// ============================================================================
// STACK TESTS
// ============================================================================

testSection('STACK TESTS');

try {
  const stack = new Stack();
  
  // Test 1: isEmpty on new stack
  assert(stack.isEmpty() === true, 'New stack should be empty');
  
  // Test 2: size on empty stack
  assert(stack.size() === 0, 'Empty stack should have size 0');
  
  // Test 3: push items
  stack.push(1);
  assert(stack.size() === 1, 'Stack size should be 1 after push');
  
  stack.push(2);
  stack.push(3);
  assert(stack.size() === 3, 'Stack size should be 3 after 3 pushes');
  
  // Test 4: isEmpty on non-empty stack
  assert(stack.isEmpty() === false, 'Stack with items should not be empty');
  
  // Test 5: peek
  assert(stack.peek() === 3, 'Peek should return last pushed item (3)');
  assert(stack.size() === 3, 'Peek should not change size');
  
  // Test 6: pop
  const popped = stack.pop();
  assert(popped === 3, 'Pop should return last pushed item (3)');
  assert(stack.size() === 2, 'Size should decrease after pop');
  
  // Test 7: LIFO order
  assert(stack.pop() === 2, 'Pop should return 2 (LIFO order)');
  assert(stack.pop() === 1, 'Pop should return 1 (LIFO order)');
  
  // Test 8: pop on empty stack
  assert(stack.pop() === undefined, 'Pop on empty stack should return undefined');
  
  // Test 9: clear
  stack.push(10);
  stack.push(20);
  stack.clear();
  assert(stack.size() === 0, 'Clear should remove all items');
  assert(stack.isEmpty() === true, 'Stack should be empty after clear');
  
} catch (error) {
  console.log(`✗ Stack tests failed with error: ${error.message}`);
}


// ============================================================================
// QUEUE TESTS
// ============================================================================

testSection('QUEUE TESTS');

try {
  const queue = new Queue();
  
  // Test 1: isEmpty on new queue
  assert(queue.isEmpty() === true, 'New queue should be empty');
  
  // Test 2: size on empty queue
  assert(queue.size() === 0, 'Empty queue should have size 0');
  
  // Test 3: enqueue items
  queue.enqueue(1);
  assert(queue.size() === 1, 'Queue size should be 1 after enqueue');
  
  queue.enqueue(2);
  queue.enqueue(3);
  assert(queue.size() === 3, 'Queue size should be 3 after 3 enqueues');
  
  // Test 4: isEmpty on non-empty queue
  assert(queue.isEmpty() === false, 'Queue with items should not be empty');
  
  // Test 5: peek
  assert(queue.peek() === 1, 'Peek should return first enqueued item (1)');
  assert(queue.size() === 3, 'Peek should not change size');
  
  // Test 6: dequeue
  const dequeued = queue.dequeue();
  assert(dequeued === 1, 'Dequeue should return first enqueued item (1)');
  assert(queue.size() === 2, 'Size should decrease after dequeue');
  
  // Test 7: FIFO order
  assert(queue.dequeue() === 2, 'Dequeue should return 2 (FIFO order)');
  assert(queue.dequeue() === 3, 'Dequeue should return 3 (FIFO order)');
  
  // Test 8: dequeue on empty queue
  assert(queue.dequeue() === undefined, 'Dequeue on empty queue should return undefined');
  
  // Test 9: clear
  queue.enqueue(10);
  queue.enqueue(20);
  queue.clear();
  assert(queue.size() === 0, 'Clear should remove all items');
  assert(queue.isEmpty() === true, 'Queue should be empty after clear');
  
} catch (error) {
  console.log(`✗ Queue tests failed with error: ${error.message}`);
}


// ============================================================================
// HASHMAP TESTS
// ============================================================================

testSection('HASHMAP TESTS');

try {
  const map = new HashMap();
  
  // Test 1: size on new map
  assert(map.size() === 0, 'New map should have size 0');
  
  // Test 2: set and get
  map.set('name', 'Alice');
  assert(map.get('name') === 'Alice', 'Get should return the set value');
  assert(map.size() === 1, 'Size should be 1 after one set');
  
  // Test 3: multiple key-value pairs
  map.set('age', 25);
  map.set('city', 'New York');
  assert(map.size() === 3, 'Size should be 3 after three sets');
  assert(map.get('age') === 25, 'Get should return correct value for age');
  assert(map.get('city') === 'New York', 'Get should return correct value for city');
  
  // Test 4: update existing key
  map.set('name', 'Bob');
  assert(map.get('name') === 'Bob', 'Set should update existing key value');
  assert(map.size() === 3, 'Size should not change when updating');
  
  // Test 5: has method
  assert(map.has('name') === true, 'Has should return true for existing key');
  assert(map.has('country') === false, 'Has should return false for non-existing key');
  
  // Test 6: get non-existing key
  assert(map.get('country') === undefined, 'Get should return undefined for non-existing key');
  
  // Test 7: delete
  const deleted = map.delete('age');
  assert(deleted === true, 'Delete should return true when key exists');
  assert(map.has('age') === false, 'Has should return false after delete');
  assert(map.size() === 2, 'Size should decrease after delete');
  
  // Test 8: delete non-existing key
  const notDeleted = map.delete('country');
  assert(notDeleted === false, 'Delete should return false when key does not exist');
  
  // Test 9: keys method
  map.clear();
  map.set('a', 1);
  map.set('b', 2);
  map.set('c', 3);
  const keys = map.keys();
  assert(keys.length === 3, 'Keys should return array of all keys');
  assert(keys.includes('a') && keys.includes('b') && keys.includes('c'), 
         'Keys should contain all set keys');
  
  // Test 10: values method
  const values = map.values();
  assert(values.length === 3, 'Values should return array of all values');
  assert(values.includes(1) && values.includes(2) && values.includes(3),
         'Values should contain all set values');
  
  // Test 11: clear
  map.clear();
  assert(map.size() === 0, 'Clear should remove all pairs');
  assert(map.keys().length === 0, 'Keys should be empty after clear');
  
  // Test 12: collision handling (keys that hash to same bucket)
  map.set('abc', 100);
  map.set('bca', 200);
  assert(map.get('abc') === 100, 'Should handle collisions correctly (abc)');
  assert(map.get('bca') === 200, 'Should handle collisions correctly (bca)');
  
} catch (error) {
  console.log(`✗ HashMap tests failed with error: ${error.message}`);
}


// ============================================================================
// PRINT RESULTS
// ============================================================================

printResults();

