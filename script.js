const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Demo credentials
    const demoEmail = "admin@example.com";
    const demoPassword = "123456";

    if(email === demoEmail && password === demoPassword){

        message.style.color = "green";
        message.textContent = "Login Successful!";

        setTimeout(()=>{
            window.location.href = "dashboard.html";
        },1500);

    }else{

        message.style.color = "red";
        message.textContent = "Invalid Email or Password";

    }

});