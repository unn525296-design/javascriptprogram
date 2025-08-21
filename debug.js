// ================== BUGGY CODES ==================

// Buggy Code 1: Array Sum
let numbers = [1, 2, 3, 4,5];
let sum = 0;
for (let i = 0; i <numbers.length; i++) {
    sum = sum + numbers[i];
}

console.log("Sum is: " + sum);


// Buggy Code 2: Reverse String
let str = "Ayush";
let rev = "";
for (let i = str.length - 1; i >= 0; i--) {
    rev += str[i];
}

console.log("Reversed: " + rev);


// Buggy Code 3: Even Numbers Filter
let arr = [1, 2, 3, 4, 5, 6];
let evens = arr.filter(num => {
    if (num % 2 == 0) {
        return true;
    }
});
console.log(evens);


// Buggy Code 4: Object Property
let user = { name: "Ayush", age: 21 };
console.log("User city is: " + user.city);


// Buggy Code 5: Multiplication Table
let n = 5;
for (let i = 1; i <=10; i++) {
    console.log(n + " x " + i + " = " + n * i);
}


// Buggy Code 6: Factorial
let num = 5;
let fact = 1;
for (let i = 1; i <= num; i++) {
    fact = fact * i;
}
console.log("Factorial: " + fact);

// Buggy Code 7: Palindrome Check
let word = "madam";
let reversed = word.split("").reverse().join("");
if (word == reversed) {
    console.log(word + " is Palindrome");
} else {
    console.log(word + " is Not Palindrome");
}


// Buggy Code 8: Average of Array
let marks = [80, 90, 70, 60];
let total = 0;
for (let i = 0; i < marks.length; i++) {
    total += marks[i];
}
let avg = total / marks.length;
console.log("Average marks: " + avg);
