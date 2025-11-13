//PART 3: HASHMAP (Key-Value Store)

class HashMap {
    constructor(size = 50) {
        this.buckets = Array(size).fill(null).map(() => []);
        this.count = 0;
    }

    hash(key) {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash = (hash + key.charCodeAt(i) * i) % this.buckets.length;
        }
        return hash;
    }

    set(key, value) {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket[i][1] = value;
                return;
            }
        }

        bucket.push([key, value]);
        this.count++;
    }

    get(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                return bucket[i][1];
            }
        }

        return undefined;
    }

    has(key) {
        return this.get(key) !== undefined;
    }

    delete(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket.splice(i, 1);
                this.count--;
            }
        }
    }

    size() {
        return this.count;
    }

    clear() {
        this.buckets = Array(this.buckets.length).fill(null).map(() => []);
        this.count = 0;
      }

    keys() {
        const allKeys = [];
        for (let i = 0; i < this.buckets.length; i++) {
            const bucket = this.buckets[i];
            for (let j = 0; j < bucket.length; j++) {
                allKeys.push(bucket[j][0]);
            }
        }
        return allKeys;
    }

    values() {
        const allValues = [];
        for (let i = 0; i < this.buckets.length; i++) {
            const bucket = this.buckets[i];
            for (let j = 0; j < bucket.length; j++) {
                allValues.push(bucket[j][1]);
            }
        }
        return allValues;
    }
}


const map = new HashMap();
map.set('name', 'John');
map.set('age', 30);
map.set('city', 'New York');

console.log(map.get('name'));
console.log(map.get('age'));
console.log(map.get('city'));
console.log(map.has('age'));


// console.log(map.clear());
console.log(map.keys());
console.log(map.values());
console.log(map.size());