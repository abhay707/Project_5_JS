let emailError = document.getElementById("email-error");
let passError = document.getElementById("pass-error");
const form = document.querySelector("form")

let email = document.getElementById("email");
let password = document.getElementById("Password");

function checkPass(){
    if(password.value.length < 8) return false;
    else return true;
}

function checkEmain(){
    emailValue = email.value.trim();
    const regex = /^[a-zA-Z0-9_.+\-]+[\x40][a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

    return regex.test(emailValue);
}

form.addEventListener("submit", (e) =>{
    e.preventDefault()

    emailError.innerHTML = "";
    passError.innerHTML = "";

    if(!checkEmain()){
        emailError.innerHTML = `
            <p style="color: red;">Make sure email is more than 3 characters and has @ and a .</p>
       `
    }

    if(!checkPass()){
        passError.innerHTML =`
            <p style="color: red;">Make sure password is more than 8 characters.</p>
        `
    }

    if(checkEmain() && checkPass()){

        if(confirm("Are you sure you want to submit?")){
        
            passError.innerHTML =`
                <p style="color: green;">All good to go!</p>
            `
            alert("Successful signup!");
        
        }else{
            form.reset();
            window.location.reload();
        }
    }

})