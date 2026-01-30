// Union Types Exercise 1
type IDType = number | string;

const showID = (id: IDType): void => {
    console.log(`Your ID is: ${id}`);
};

// showID(123);
// showID("ABC123");



// Union Types Exercise 2
type Fruit = "apple" | "banana" | "orange";

const eatFruit = (fruit: Fruit): void => {
    console.log(`You ate an ${fruit}.`);
};

// eatFruit("apple");
// eatFruit("orange");



// Union Types Exercise 3
type Result = true | false;

const printResult = (result: Result): void => {
    if (result) {
        console.log("Pass");
    } else {
        console.log("Fail");
    }
};

// printResult(true);
// printResult(false);



// Interfaces, Type Aliases Exercise 1
interface Book {
    title: string;
    pages: number;
}

const describeBook = (book: Book): void => {
    console.log(`The book ${book.title} has ${book.pages} pages.`);
};

// describeBook({
//     title: "Cool Book",
//     pages: 500
// });



// Interfaces, Type Aliases Exercise 2
interface Teacher {
    name: string;
    subject: string;
}

interface Employee {
    id: number;
    email: string;
}

type SchoolTeacher = Teacher & Employee;

const printTeacherInfo = (teacher: SchoolTeacher): void => {
    console.log(`Name: ${teacher.name}`);
    console.log(`Subject: ${teacher.subject}`);
    console.log(`ID: ${teacher.id}`);
    console.log(`Email: ${teacher.email}`);
};

// printTeacherInfo({
//     name: "Bob",
//     subject: "History",
//     id: 123,
//     email: "bob@teacher.com"
// });



// Interfaces, Type Aliases Exercise 3
interface Car {
    brand: string;
    year: number;
}

const printCar = (car: Car): void => {
    console.log(`Brand: ${car.brand} Year: ${car.year}`);
};

printCar({
    brand: "Tesla",
    year: 2024
});