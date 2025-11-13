// •	Use your Stack class to reverse a string.
// •	Use it to check if parentheses are balanced:
// "({[]})" → ✅ balanced
// "(])" → ❌ not balanced

class Stack {
    constructor() {
        this.items = [];
    }

    push(item) {
        this.items.push(item);
    }

    pop() {
        return this.items.pop();
    }

    peek() {
        return this.items[this.items.length - 1];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }

    clear() {
        this.items = [];
    }
}

// Challenge 1: Reverse a string using Stack
function reverseString(str) {
    const stack = new Stack();
    
    // Push all characters onto the stack
    for (let char of str) {
        stack.push(char);
    }
    
    // Pop all characters to build reversed string
    let reversed = '';
    while (!stack.isEmpty()) {
        reversed += stack.pop();
    }
    
    return reversed;
}

// Challenge 2: Check if parentheses are balanced
function isBalanced(expression) {
    const stack = new Stack();
    const pairs = {
        ')': '(',
        ']': '[',
        '}': '{'
    };
    
    // Loop through each character in the expression
    for (let char of expression) {
        // If it's an opening bracket, push it onto the stack
        if (char === '(' || char === '[' || char === '{') {
            stack.push(char);
        }
        // If it's a closing bracket
        else if (char === ')' || char === ']' || char === '}') {
            // If stack is empty or top doesn't match, it's unbalanced
            if (stack.isEmpty() || stack.pop() !== pairs[char]) {
                return false;
            }
        }
    }
    
    // Stack should be empty if all brackets are balanced
    return stack.isEmpty();
}

// Test the functions
console.log('=== Reverse String ===');
console.log(reverseString('career')); // "olleh"
console.log(reverseString('Stack')); // "kcatS"

console.log('\n=== Balanced Parentheses ===');
console.log('({[]})', '→', isBalanced('({[]})') ? '✅ balanced' : '❌ not balanced');
console.log('(])', '→', isBalanced('(])') ? '✅ balanced' : '❌ not balanced');
console.log('()[]{}', '→', isBalanced('()[]{}') ? '✅ balanced' : '❌ not balanced');
console.log('([)]', '→', isBalanced('([)]') ? '✅ balanced' : '❌ not balanced');