
//1-misol


// class BankAccount {
//     constructor(owner, balance) {
//         this.owner = owner;
//         this.#balance = balance;
//     }

//     #balance;

//     deposit(amount) {
//         if (amount <= 0) {
//             throw new Error("Summa 0 dan katta bo'lishi kerak");
//         }

//         this.#balance += amount;
//     }

//     withdraw(amount) {
//         if (amount <= 0) {
//             throw new Error("Summa 0 dan katta bo'lishi kerak");
//         }

//         if (amount > this.#balance) {
//             throw new Error("Hisobda yetarli pul yo'q");
//         }

//         this.#balance -= amount;
//     }

//     getBalance() {
//         return this.#balance;
//     }
// }


// let bank = new BankAccount("Ali", 1000000);

// bank.deposit(500000);
// bank.withdraw(200000);

// console.log(bank.owner);
// console.log(bank.getBalance());
















//2-misol

// class Vehicle {
//   constructor(brand, model, pricePerDay) {
//     this.brand = brand;
//     this.model = model;
//     this.pricePerDay = pricePerDay;
//   }

//   rent(days) {
//     return this.pricePerDay * days;
//   }

//   calculatePrice(days) {
//     return this.rent(days);
//   }
// }


// class Car extends Vehicle {
//   rent(days) {
//     return this.pricePerDay * days;
//   }
// }


// class Motorcycle extends Vehicle {
//   rent(days) {
//     return this.pricePerDay * days * 0.9;
//   }
// }


// class Truck extends Vehicle {
//   rent(days) {
//     return this.pricePerDay * days * 1.2;
//   }
// }


// const car = new Car("BMW", "M5", 100);
// const moto = new Motorcycle("Honda", "CBR", 100);
// const truck = new Truck("Volvo", "FH", 100);


// console.log(car.calculatePrice(5));
// console.log(moto.calculatePrice(5));
// console.log(truck.calculatePrice(5));




// 3-masala
// class Product {
//     constructor(id, name, price, stock) {
//         this.id = id;
//         this.name = name;
//         this.price = price;
//         this.stock = stock;
//     }
// }

// let p1 = new Product(1, "Telefon", 3000000, 3);

// class Cart {
//     constructor() {
//         this.products = [];
//     }

//     add(product, quantity) {
//         if (quantity > product.stock) {
//             console.log("Mahsulot yetarli emas");
//         } else {
//             this.products.push(product);
//             console.log("Mahsulot qo'shildi");
//         }
//     }

//     remove(id) {
//         for (let i = 0; i < this.products.length; i++) {
//             if (this.products[i].id == id) {
//                 this.products.splice(i, 1);
//             }
//         }
//     }

//     total() {
//         let sum = 0;

//         for (let i = 0; i < this.products.length; i++) {
//             sum += this.products[i].price;
//         }

//         console.log(sum);
//     }
// }

// class User {
//     constructor(name) {
//         this.name = name;
//         this.cart = new Cart();
//     }

//     addToCart(product, quantity) {
//         this.cart.add(product, quantity);
//     }
// }

// class Order {
//     constructor(cart) {
//         this.cart = cart;
//         this.status = "Yangi";
//     }

//     show() {
//         this.cart.total();
//         console.log(this.status);
//     }
// }

// let user = new User("Ali");

// user.addToCart(p1, 2);

// let order = new Order(user.cart);

// order.show();

//4-masala

// class Person {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     getInfo() {
//         console.log(this.name, this.age);
//     }
// }

// class Student extends Person {
//     constructor(name, age, studentId) {
//         super(name, age);

//         this.studentId = studentId;
//         this.subjects = [];
//     }

//     addSubject(subject) {
//         this.subjects.push(subject);
//     }

//     getInfo() {
//         console.log(this.name, this.age, this.studentId);
//         console.log(this.subjects);
//     }
// }

// class Teacher extends Person {
//     constructor(name, age, salary) {
//         super(name, age);

//         this.salary = salary;
//         this.subjects = [];
//     }

//     addSubject(subject) {
//         this.subjects.push(subject);
//     }

//     getInfo() {
//         console.log(this.name, this.age, this.salary);
//         console.log(this.subjects);
//     }
// }

// class Course {
//     constructor(name) {
//         this.name = name;
//         this.teacher = null;
//         this.students = [];
//     }

//     addStudent(student) {
//         for (let i = 0; i < this.students.length; i++) {
//             if (this.students[i].studentId == student.studentId) {
//                 console.log("Bu student mavjud");
//                 return;
//             }
//         }

//         this.students.push(student);
//     }

//     removeStudent(studentId) {
//         for (let i = 0; i < this.students.length; i++) {
//             if (this.students[i].studentId == studentId) {
//                 this.students.splice(i, 1);
//                 console.log("Student o'chirildi");
//                 return;
//             }
//         }
//     }

//     setTeacher(teacher) {
//         this.teacher = teacher;
//     }

//     getStudents() {
//         return this.students;
//     }

//     getCourseInfo() {
//         console.log("Kurs:", this.name);
//         console.log("O'qituvchi:", this.teacher);
//         console.log("Studentlar:", this.students);
//     }
// }

// let s1 = new Student("Ali", 20, 1);
// let s2 = new Student("Vali", 21, 2);

// let t1 = new Teacher("Anvar", 35, 5000000);

// s1.addSubject("JavaScript");
// s1.addSubject("HTML");

// t1.addSubject("JavaScript");

// let course = new Course("Frontend");

// course.setTeacher(t1);

// course.addStudent(s1);
// course.addStudent(s2);


// course.addStudent(s1);

// course.getCourseInfo();

// s1.getInfo();
// t1.getInfo();

// course.removeStudent(1);