const name = "aryan"

// if(name)
//    console.log("Got it")
    

//flasy false,0,null,NaN,undefined,"",-0,Bigint 0n,
//truthy : true,[],'0','false'," ",function(),{}

//object length

const newobj ={}

if(Object.keys(newobj).length===0)
{
    //console.log("yes  working");
    
}

//nullish coalescing operator(??):null,undefined
let v ;
v = null ?? 16;
console.log(v);
