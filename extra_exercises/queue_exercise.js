class Queue {
    constructor() {
        this.items = [];
    }

    enqueue(item) {
        this.items.push(item);
    }

    dequeue() {
        return this.items.shift();
    }

    peek() {
        return this.items[0];
    }

    isEmpty() {
        return this.length === 0;
    }

    size() {
        return this.length;
    }

    clear() {
        this.length = 0;
    }
}

const queue = new Queue();

queue.enqueue("A");
queue.enqueue("B");
console.log(queue.dequeue()); 
// console.log(queue.peek());
// console.log(queue.isEmpty());
// console.log(queue.size());
// console.log(queue.clear());
// console.log(queue.peek());
// console.log(queue.isEmpty());
// console.log(queue.size());