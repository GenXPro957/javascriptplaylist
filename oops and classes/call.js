function Setusername(username){
this.username = username
}

function createuser(username,email,password)
{
    Setusername(username)
    this.email = email
    this.password = password
}

const user = new createuser("aryan","aryan@gmail.com","9801871528")
console.log(user);
