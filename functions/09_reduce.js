const mynum = [1,2,3]

// const mydata = mynum.reduce( function(acc, curr) {
//     return acc+curr
// },0 )
const mydata = mynum.reduce( (acc,curr)=> acc+curr,0 )


//console.log(mydata);

const cousrsecart = [
     {
        course:"c++",
        price:999
        
     },
     {
        course:"js",
        price:1001
        
     },
     {
        course:"react",
        price:1002
        
     },
]

const totalprice = cousrsecart.reduce( (acc,i)=> acc+i.price,0)
console.log(totalprice);

