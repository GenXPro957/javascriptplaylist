//object iterator

const obj ={
    cpp:"c++",
    js:"javascript",
    rb:"ruby"
}

for (const k in obj) {
   //console.log(`${k} is the shortform of ${obj[k]}`);
   
}

//   FOR EACH

const arrrr = [12,34,45,657,8]
// arrrr.forEach( function (i)
// {
//     console.log(i);
    
// })

// arrrr.forEach( (i)=>{
//     console.log(i);
    
// })

// FULL ACCESS

// arrrr.forEach((k,index,arrrr)=>{
// console.log(k,index,arrrr);

// })

//ARRAY OF OBJECTS

const mycode =[
    {
        name:"aryan",
        age:23
    },
    {
        name:"ssgj",
        year:2019
    }
]

mycode.forEach( (i)=>{
    console.log(i.name);
    
})