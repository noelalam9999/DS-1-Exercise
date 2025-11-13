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

const stack = new Stack();
stack.push(1);
stack.push(2);
stack.push(3);
stack.push(5);
stack.push(7);
// console.log(stack.peek());
// console.log(stack.pop());
console.log(stack.peek());
// console.log(stack.isEmpty());
// console.log(stack.size());
// console.log(stack.clear());
// console.log(stack.isEmpty());
console.log(stack.size());