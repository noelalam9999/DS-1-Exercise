// •	Use the queue to simulate a printer queue:
// •	Jobs: “Print A”, “Print B”, “Print C”.
// •	Process them one by one.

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
    isEmpty() {
        return this.items.length === 0;
    }
}

const printQueue = new Queue();

printQueue.enqueue("Print A");
printQueue.enqueue("Print B");
printQueue.enqueue("Print C");


while (!printQueue.isEmpty()) {
    const job = printQueue.dequeue();
    console.log(`printing ${job}...`)
}