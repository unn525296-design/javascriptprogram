let array = [1,2,3,4,5,6,7,8];
console.log(array);

//Filter Method...
let onlyEven = array.filter(n => n % 2 == 0);
console.log(onlyEven);

let arr = [ "apple" , "banana" , "mango"];
let newarr = [arr[0].toUpperCase(), arr[1].toUpperCase(), arr[2].toUpperCase()];
console.log(newarr);

let arr2 = " MERN Stack Developer ";
console.log(arr2.trim());
console.log(arr2.toUpperCase());
console.log(arr2.includes("STACK"));

let obj ={
      name:"ayush",
      age:21
 };
 let aaaa = [obj,{name:"Ary",age:22}];
console.log(aaaa.filter(aaaa=>(aaaa.age>20)));

 let varia = "i love javascript";
let aru= [console.log(varia.split(" ").reverse().join(" "))];
//let arii=varia.join(" ");
//console.log(arii)