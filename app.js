var users = [];
var container = document.getElementById("auth-container"); //

function userInput() {
    var emailField = document.getElementById("user-email"); //
    var passField = document.getElementById("user-pass"); //
    
    emailField.style.border = "1px solid #ccc";
    passField.style.border = "1px solid #ccc";

    if (emailField.value === "" || passField.value === "") {
        if (emailField.value === "") emailField.style.border = "2px solid red";
        if (passField.value === "") passField.style.border = "2px solid red";
        return; // Code yahan ruk jayega bina alert ke
    }

    var name = document.getElementById("user-name-select").value; //
    var role = document.getElementById("user-role-select").value; //
    
    users.push({ name: name, email: emailField.value, pass: passField.value, role: role });

    container.innerHTML = `
        <p class="small green">LOGIN</p>
        <h2>Enter your credentials</h2>
        <input id="login-email" type="email" placeholder="Email" />
        <input id="login-pass" type="password" placeholder="Password" />
        <button onclick="loginNow()">Login Now</button>
    `;
}

function loginNow() {
    var inEmail = document.getElementById("login-email");
    var inPass = document.getElementById("login-pass");

    // Reset borders
    inEmail.style.border = "1px solid #ccc";
    inPass.style.border = "1px solid #ccc";

    var userFound = users.find(function(item) {
        return item.email === inEmail.value && item.pass === inPass.value;
    });

    if (userFound) {
        localStorage.setItem("userName", userFound.name); //
        localStorage.setItem("userRole", userFound.role); //
        
        var now = new Date();
        localStorage.setItem("loginTime", now.getHours() + ":" + now.getMinutes()); //

        window.location.href = "home.html"; 
    } else {
        // Agar ghalat hai toh inputs red kar do
        inEmail.style.border = "2px solid red";
        inPass.style.border = "2px solid red";
    }
}