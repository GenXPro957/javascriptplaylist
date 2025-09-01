//singalton object

//const userdata = new Object() //singalton

const userdata =  {} //non-singalton




userdata.name = "Aryan"

userdata.emaol = "arviaryan@gmail.com"

userdata.islogged = false

// console.log(userdata);
const newdata = {
    email:"aryan@gmail.com",
    user1fullname :{
        fullname:{
            firstn:"aryan",
            lastn:"kumar"
        }
    }
}

const obj1 ={1:"A",2:"B"}
const obj2 = {3:"a",4:"b"}

//const obj3 ={ obj1,obj2}
// const obj3 = Object.assign({},obj1, obj2)
const obj3 = {...obj1, ...obj2}
//console.log(obj3);

//++++++++++  ARRAY OF OBJECTS ++++++++++++

const objectsarr = [
    {
       
    },
    {
       
    },
    {
       
    },

    {
       
    },
    {
        id:220,
        email:"ary@gmail"
    }
]

// console.log(objectsarr[4].email);
// console.log(userdata);
// console.log(Object.keys(userdata)); //return all the keys
// console.log(Object.values(userdata));  //return all the values
// console.log(Object.entries(userdata)); //return all the key value separately

    
// var x=20

// function foo()
// {
//     console.log(x);
//     x=10
   
// }
// foo()

    
// foo()
// var foo = 20
// function foo()
// {
//     console.log("hi thetre");
    
// }
// foo()

// for(var i=1;i<=3;i++)
// {
//     setTimeout(()=>{
//         console.log(i);
        
//     },1000);
    
// }

//+++++++++++++++++++  DE-Structure  ++++++++++++++++

const parsel = {
    praseldatail: "financial",
    parselval:1200,
    parselown:"Aryan"
}

//to destruct the object
const {praseldatail:dtail } = parsel          //  destructure of object
console.log(parsel.praseldatail);
console.log(dtail);


//jaison format
{
    // "key":"data"
    // "key2":"time"
}

