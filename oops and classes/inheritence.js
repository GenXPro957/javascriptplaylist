class User 
{
    constructor(username)
    {
    this.username = username
    }

    logme()
    {
        console.log(`Username is ${this.username}`);
        
    }
};    

class child extends User{
    constructor(username,email,pass)
    {
        super(username)
        this.email = email
        this.pass = pass
    }

    addCourse()
    {
        console.log(`A new course has been added by ${this.username}`);
        
    }
};

const chai = new child('Aryan','aryan@9570','123@123')
chai.addCourse();
