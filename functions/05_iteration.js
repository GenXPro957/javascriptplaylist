const arr= [12,3,4,5,6,7,67]

for (const element of arr) {
   // console.log(element);
    
}


const str = "Aryan Kumar"

for (const s of str) {
    if(s==" ")
    continue
    //console.log(s);
    
}

const mpp = new Map()
mpp.set(1,1)
mpp.set(2,1)
mpp.set(3,1)
mpp.set(1,0)

for (const [k,v] of mpp) {
    console.log(k,':-',v);
    
}
