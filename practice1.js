// function greet()
// {
//     console.log("hello");
// }
// greet();

// const greet = ()=>{
//     console.log("hello");
// }
// greet();

// function greet(name,Callback)
// {
//     console.log("hi"+name)
//     Callback()
// }
// function  callme()
// {
//     console.log("I am Callback functional")
// }
// greet("peter ",callme)

// const calculate=(a,b,operation) =>{
//     return operation(a,b)
// }
// const addition = calculate(3,4,function(n1,n2){
//     return n1+n2
// })
// console.log(addition)

// const ticket = new Promise(function(resolve,reject){
//     const isBoarded =true
//     if(isBoarded)
//     {
//         resolve("you are in the flight")
//     }else{
//         reject("your flight is been cancelled")
//     }
// })
// ticket.then((data)=>
// {
//     console.log("woho",data)
//     .catch((data)=>{
//         console.log("oh,No",data);
//     })
//     .finally(()=>
//     {
//         console.log("Hijack it")
//     })
// })

function getData()
{
    return new Promise(resolve =>
    {
        setTimeout(()=>
        {
            resolve("data recieved");
        },3000)
    })
}
async function showData(){
    console.log("start");
    let data = await getData();
    console.log(data);
}
showData();
