// these are taken from ChatGPT to practice and sharpen my skills


class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log(`Hi, my name is ${this.name} and I am ${this.age}`)
    }
}
const person = new Person("rokib", 24);
person.introduce();




class Student extends Person {
    constructor(name, age, grade) {
        super(name, age);
        this.grade = grade;
    }

    introduce() {
        console.log(`My name is ${this.name} and I am ${this.age} and my grade is ${this.grade}`)
    }

    compareAge() {
        if (this.age > person.age) {
            console.log(`${this.name} is older than ${person.name}`)
        } else if (this.age < person.age) {
            console.log(`${this.name} is younger than ${person.name}`)
        } else {
            console.log(`${this.name} is the same age as ${person.name}`)
        }
    }
}

const student = new Student("hannan", 8, "A+");
student.introduce();
student.compareAge();

