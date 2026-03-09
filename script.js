function login(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    // Demo credentials
    let correctUser = "admin";
    let correctPass = "1234";

    if(username === correctUser && password === correctPass){
        message.style.color = "green";
        message.innerHTML = "Login Successful!";
    }
    else{
        message.style.color = "red";
        message.innerHTML = "Invalid Username or Password";
    }
}