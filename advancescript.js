// //settimeout
// // console.log(333)
// // console.log(333)
// // function hello()
// // {
// //     console.log("hello")
// // }
// // setTimeout(hello,4000)
// // console.log(333)
// // console.log(333)
// function print() {
//     console.log(1)
// }
// setTimeout(print, 4000)
// console.log(2)
// console.log(3)
// console.log(4)
// console.log(5)
// console.log(6)
// console.log(7)
// console.log(8)
// console.log(9)
// console.log(10)

// //Call back funtion....
// function fetch_data(CALLBACK)
// {
//     setTimeout(()=>
//     {
//         CALLBACK("data recieved")
//     },4000)
// }
// fetch_data((msg)=>{
//     console.log(msg)
// })

// callback<<promise <<async await

//callback hull
// setTimeout(()=>
// {   console.log("step1")
//     setTimeout(()=>
//     {
//         console.log("step2")
//         setTimeout(()=>
//         {
//             console.log("step3")
//         },1000)
//     },2000)
// },2000)

//promise 
// let promise = new Promise((resolve,reject)=>
// {
//     let success = false;
//     // let success = true;
//     if(success){
//         resolve("workdone")
//     }
//     else{
//         reject("error!!")
//     }
// })
// promise.then(result=> console.log(result))
//     .catch(error => console.log(error))

let order_pizza = new Promise((resolve,reject) =>
{
    setTimeout(()=>{
        let available =false
        if(available)
        {
            resolve("pizza delivered")
        }
        else
        {
            reject("pizza not available")
        }
    },4000)
})
order_pizza.then(result => console.log(result))
.catch(error => console.log(error))