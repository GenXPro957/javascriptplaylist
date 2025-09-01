const arrr = ["aryan", "rohan","nitya"]

// const code=arrr.forEach( (i)=>{
//     console.log(i);
//     //return i; //can not return 
// })
// console.log(code);


//FILTER IMPLEMENTATION
const d1 = [1,2,3,4,5,6,7,8,9,10]
//const val = d1.filter( (num)=>  num>5 )

// const val = d1.filter( (num)=>{
//     return num>5
// })

//USING FOREACH

// const newAr =[]

// d1.forEach( (num)=>{
//         if(num>5)
//         newAr.push(num)
// })


const objdata = [
    {
        title:"champak",
        genere:"Adventure",
        publish:2019,
        edition:2005
    },
    {
        title:"revolution 2050",
        genere:"Romance",
        publish:2018,
        edition:2015
    },
    {
        title:"Half Girlfriend",
        genere:"Romance",
        publish:2017,
        edition:2000
    },
    {
        title:"Jeth ala",
        genere:"Horror",
        publish:2023,
        edition:2016
    },
    {
        title:"da vinchi",
        genere:"Adventure",
        publish:2090,
        edition:2002
    },
    {
        title:"street",
        genere:"Drama",
        publish:1990,
        edition:1980
    },
    {
        title:"local train",
        genere:"History",
        publish:2023,
        edition:2015
    }
]

const data = objdata.filter((bk)=> bk.genere === "Adventure" )
console.log(data);
