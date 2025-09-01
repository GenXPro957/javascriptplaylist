const user ={
    username:'Aryan kumar',
    age:25,
    married:false,
    getuserinfo(){
        console.log(this.username);
        
    }
}

console.log(user.username);
user.getuserinfo()