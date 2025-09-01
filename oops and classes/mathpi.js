const decriptor = Object.getOwnPropertyDescriptor(Math, "PI")
///console.log(decriptor);
// Neither writable nor enumerable

const chai = {
    name:"Masala Chai",
    price:300,
    isAvailable:true,
    chaistatus(){
        console.log("Chai ready hai");
        
    }
}

//console.log(Object.getOwnPropertyDescriptor(chai,"name"));
//Modify its control
Object.defineProperty(chai,"name",{
    //writable:false,
    enumerable:false,
})

// console.log(Object.getOwnPropertyDescriptor(chai,"name"));
for (let [key,value] of Object.entries(chai)) {
    if(typeof value!=='function'){
    console.log(`${key}:${value}`);
    }
    
    
}