// Arrray declaration

const arra1 = [1,2,3,4,5,6,7,8,9]
const strarray = ["Artyan", "Prince"]

const dyarray = new Array(2,3,4,6,78,9,4,3)

//console.log(dyarray);

//Array Methods

// arra1.push(4)
// console.log(arra1);
// arra1.pop()
// console.log(arra1);

// arra1.unshift(8)
// console.log(arra1);

// arra1.shift()
// console.log(arra1);

// console.log(arra1.indexOf(4));
// console.log(arra1.includes(10));


const strarr = arra1.join()   //Array to string conversion

// console.log(arra1);

// console.log(strarr);  //converted to string 

const sliarray = arra1.slice(1,4)   //deep copy no memory alteration

// console.log("A", arra1 );

// console.log(sliarray);



// console.log("B", arra1 );

const spliarray = arra1.splice(1,3) //Change in original array 

// console.log(spliarray);

// console.log("C", arra1 );


// Merging Arrays

const marvel_heros = ["spiderman", "ironman", "thor"]

const dc_heros = ["Batman", "Superman", "flash"]
//marvel_heros.push(dc_heros)

const newheros= marvel_heros.concat(dc_heros)  //return new array

 console.log(newheros);
 
 //spread operator
 const allhero = [...dc_heros,...marvel_heros]  //combine all the array elements

// console.log(allhero);

const another_arrya = [1,2,3,4,[5,6,7],8,9,[12,34,56,[67,89,90],78,89]]

//console.log(another_arrya.flat(Infinity));


// console.log(Array.from("aryan"));

// console.log(Array.of(200,300,400));










