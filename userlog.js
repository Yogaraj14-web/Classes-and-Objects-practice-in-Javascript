class User{
    constructor(username,useremail){
        this.name=username;
        this.email=useremail;
        this.log_status=false;
        
    }
    login(){
        console.log(`LOGIN : the user is ${this.name} and their emailid is ${this.email}`);
        this.log_status=true;

    }
    logout(){
        console.log(`LOGOUT : the user is ${this.name} and their emailid is ${this.email}`);
        this.log_status=false;
    }
    check_status() {
        if (this.log_status === true) {
            console.log(`the ${this.name} STATUS : Login`);
        }
        else{
        console.log(`the ${this.name} STATUS : Logout`);
    }
}
} 
let u1=new User("yogu","yogu@gmail.com");
u1.login();
u1.logout();
u1.check_status();