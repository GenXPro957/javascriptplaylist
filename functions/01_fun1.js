function mat(num1,num2)
{
    return num1+num2;
    
}

//mat(6,7)
// const val =mat(6,7)
// console.log("val:",val)


function userlogin(username)
{   
    if(!username)
        return `please enter the valid username`
    else
    return `${username} just logged in`
}



//console.log(userlogin());


//passing Arrays

function secvalret(anyarra)
{
    return anyarra[1]
}

const an = [200,300,400]

console.log(secvalret(an));


//passing Object

function objectret(anyobj)
{
    return `My username is ${anyobj.name} and my age is ${anyobj.age}`
}

const obj ={
    name:"aryan",
    age:25
}

console.log(objectret(obj));

