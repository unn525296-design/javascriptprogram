//Array Methods
let num = [1,2,4,3,5];
let array=num.forEach( n => {
    console.log(n);
});

//MAP FUNCTION
let double =num.map(n=>n*2);
console.log(double);

//Filter Method...
let onlyEven = num.filter(n=>n%2==0);
console.log(onlyEven);

//Reducce Method....
let sum = num.reduce((acc,curr)=>acc+curr,0);
console.log(sum);

//Some Method....
let hasEven = num.some(n=>n%2==0);
console.log(hasEven);

//Find Method..
let firstOdd = num.find(n=>n%2==1);
console.log(firstOdd);

//FindIndex Method...
let find5 = num.findIndex(n=>n==5);
console.log(find5);

//Sort Method(descending)...
let sortedarray = num.sort((b,a)=>a-b);
console.log(sortedarray);

//Sort Method(Ascending)...
let sortedarray1 = num.sort((a, b) => a - b);
console.log(sortedarray1);

//String method...
let s = "   Hello   JavaScript  !!!";
console.log(s.length);
console.log(s.trim());
console.log(s.toUpperCase());
console.log(s.toLowerCase());
console.log(s.includes("python"));
console.log(s.includes("java"));
console.log(s.includes("Hel"));
console.log(s.startsWith("H"));
console.log(s.endsWith("!"));
console.log(s.indexOf("H"));
console.log(s.lastIndexOf("l"));
console.log(s.slice(2,4));
console.log(s.replace("Hello","apple"));
console.log("apple,apple,apple".replaceAll("apple","hello"));
console.log(s.split("J"));


//object method 
const user = {name:"aryan",age: 26 , color:"blue"};
console.log(user.name);
const{name,age,color}=user;
console.log(name);
console.log(age);
console.log(color);

const obj1 = {a:1,b:2,c:3};
const obj2 ={d:4,e:5};
const newobj = {...obj1}//copy
console.log(newobj);
const merged = {...obj1,...obj2};
console.log(merged);

//nested object..
const userr={
    name:"aryan",
    age:24,
    address:{
        city: "satna",
        pin: 485001
    }
}
console.log(userr.address.pin);
console.log(userr.name);

const student = {
    name : "ayush",
    age:23,
    class : "3rd",
    marks : 89
}
console.log(Object.keys(student));
console.log(Object.values(student));
console.log(Object.entries(student));

// import {add,pi} from './maths.js';
// console.log(2,5);


let naam ="aryan";
let ageee=26;
console.log(`hi my name is  ${naam} my age is ${ageee}`);
