const promiseone = new Promise(function(resolve,reject){
            // Async Task
            //DB call, cryptographic , network

            setTimeout(function(){
                console.log('Async task is completed');
                resolve();
            },5000)
})

promiseone.then(function(){
    console.log('promise consumed');
    
})


const promisetwo = new Promise(function(resolve,reject){

    setInterval(function(){
        resolve({username:'Aryan',email:'aryan@gmail.com'})
    },5000)
})

promisetwo.then(function(user){
    console.log(user);
    
})


const promisethree = new Promise(function(resolve,reject){

    setTimeout(()=>{
        let error = true

        if(!error)
        {
            resolve({username:'Aryankumar',pass:'aryan123'})
        }
        else
        {
            reject('have some error');
            
        }

    },5000)
    
})

// promisethree
// .then((username)=>{
//     console.log(username);
    
// })
// .catch((error)=>{
// console.log(error);

// })

async function consumepromisethree() {
    try {
        const response =  await promisethree
   console.log(response);
    } catch (error) {
        console.log(error);
        
    }
   
   
}

consumepromisethree()

// fetch('https://jsonplaceholder.typicode.com/users')
//       .then(response => response.json())
//       .then(data => console.log(data));
      
  