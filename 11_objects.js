//singalton
//Object.create

//object literals  & creatation

const mysym = Symbol("mykey1")

const mydata = {
    name:"Aryan",
    age:25,
    [mysym]:"uululuu",
    "full name": "Aryan Kumar",
    blood_group:'A',
    email: "aryan@gmail.com",
    last_login :false,
    days_log :["mon", "sun"]
}

// console.log(mydata[mysym]);
// console.log(mydata.email);

mydata.email = "atryankumar@gmail.com"

// Object.freeze(mydata)

mydata.email = "alululu@gmail.com"
// console.log(mydata);
mydata.myfun = function()
{
    console.log(`Hi Aryan, ${this["full name"]}`); //using backticks
    
}

console.log(mydata.myfun());

console.log(mydata);


