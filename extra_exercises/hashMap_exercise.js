// 1.	Build your HashMap class (like the one you wrote before).
// 	•	Methods: set, get, delete, has, keys, values, clear
// 	2.	Store simple data:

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
    }
    delete(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket.splice(i, 1);
                return true;
            }
        }
    }
    has(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                return true;
            }
        }
    }
    keys() {
        const keys = [];
        for (let i = 0; i < this.buckets.length; i++) {
            const bucket = this.buckets[i];
            for (let j = 0; j < bucket.length; j++) {
                keys.push(bucket[j][0]);
            }
        }
    }
    values() {
        const values = [];
        for (let i = 0; i < this.buckets.length; i++) {
            const bucket = this.buckets[i];
            for (let j = 0; j < bucket.length; j++) {
                values.push(bucket[j][1]);
            }
        }
    }
    clear() {
        this.buckets = Array(this.buckets.length).fill(null).map(() => []);
    }
}

const hashMap = new HashMap();

hashMap.set("name", "John");
hashMap.set("age", 30);
console.log(hashMap.get("name"));
console.log(hashMap.get("age"));
console.log(hashMap.has("name"));
console.log(hashMap.has("age"));
console.log(hashMap.keys());
console.log(hashMap.values());
console.log(hashMap.clear());
console.log(hashMap.get("name"));
console.log(hashMap.get("age"));
console.log(hashMap.has("name"));
console.log(hashMap.has("age"));
console.log(hashMap.keys());
console.log(hashMap.values());