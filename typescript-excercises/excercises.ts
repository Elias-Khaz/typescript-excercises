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
