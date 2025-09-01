const mynum = [1,2,3,4,5,6,7,8,9,10]

// USING MAP

//const val = mynum.map( (v)=> v+10)
// mynum.forEach ((i)=> {
//     console.log(`values are ${i+10}`)
    
// } )

// MAP CHAINING
const val1 = mynum
                    .map( (v)=> v+10)
                    .map( (v)=> v*2)
                    .filter((v)=> v>10)

console.log(val1);
