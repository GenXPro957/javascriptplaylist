

c=900
if(true)
{
    const a=9
    let b=10
    c= 22
}
//console.log(a)
//console.log(b)
//console.log(c)

function one()
{
    const name= "aryan"

    function two()
    {
        const age=34
        console.log(name);
        
    }

    //console.log(age);   father can not access child
    two()
    
}

//one()


//++++++++++++++++++++  Hoisting  ++++++++++++++++++++++
num1()
function num1()
{
    console.log("Aryan");
    
}




num2()
let num2 = function()
{
    console.log("num2");
    
}



