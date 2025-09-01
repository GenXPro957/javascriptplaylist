// premitive

// 7 types : string ,null, number, boolean, undefined, Symbol, BigInt


const val = 33
const time = 33.6

const islogged = false

const tmp = null

const id = Symbol('hell')

const newid = Symbol('hell')  //not same




//Reference || Non-Premitive : Array, Objects, Functions


const arrexp = ["aryan","prince","prfateek"];

// console.table(arrexp);

let myobj ={
    Name: "Aryan",
    Age: 21,
}

//console.log(myobj);

const myfun = function()
{
    console.log("Hi there");
    
}
// myfun()


//++++++++++++++++++++++++++++++++ MEMORY STACK AND HEAP++++++++++++++++++++++++++++

// STACK(primitive)  HEAP(non-primitive)

//pass by value (Stack Implementatiobn)
let email = "aryan@gmail.com"

let newmail = email
newmail = "rojan@gmail.com"


console.log(newmail);
console.log(email);

//pass  by reference

let myOne = {
    Name:'Aryan',
    age: 25
}

let myTwo = myOne

myTwo.age = 20 //changes in both
console.log(myOne);
console.log(myTwo);




