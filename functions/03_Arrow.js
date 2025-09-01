const user ={
    username:"Aryan",
    price:999,
    myinfo:function()
    {
        console.log(`${this.username} , Welcome to website`);
        console.log(this);
        
    }
}


// user.myinfo()
// user.username = "Rohan"
// user.myinfo()
//console.log(this);


// function newfun()
// {
//     let username = "Aryan"
//     console.log(this);   //does not work in function but in Object only
    
// }
// newfun()


// const newfun=  ()=>
// {
//     let username = "Aryan"
//     console.log(this);   //work in arrow function too
    
// }
// newfun()


// const addnum = (n1,n2)=>
// {
//     return n1+n2    //explecitely return
// }
//console.log(addnum(2,3));

const addnum = (n1,n2)=> (n1+n2) ;  //implicitly return
     
//console.log(addnum(2,3));

const newval =  (n1,n2)=>({username:"Aryan"}) ; //implicitely object value return
//console.log(newval(2,3))


//++++++++++++++++++++ Imediate Invoked Function Expression +++++++++++++++++++++++++

(function chai(){
    console.log(`1st Function`)
    
})();

( (name)=>{
    console.log(`${name}`)
    
})('Aryan');