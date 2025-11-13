// PART 2: QUEUE (First In, First Out)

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

    front() {
        return this.items[1];
    }

    rear() {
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

const queue = new Queue();
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);
queue.enqueue(4);
// console.log(queue.dequeue());
// console.log(queue.peek());
// console.log(queue.isEmpty());
console.log(queue.front());
console.log(queue.rear());
// console.log(queue.clear());
console.log(queue.size());