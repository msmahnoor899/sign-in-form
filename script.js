function GetValue(event, username, firstname, lastname, email, password, repeat_password){
event.preventDefault() 
let username_field = document.getElementById(username).value
let firstname_field = document.getElementById(firstname).value
let lastname_field = document.getElementById(lastname).value
let email_field = document.getElementById(email).value
let password_field = document.getElementById(password)
let repeat_password_field = document.getElementById(repeat_password)
if (repeat_password_field.value === password_field.value) {
     submit_btn.style.backgroundColor = "green";
        submit_btn.style.Color = "white";
        alert('your form has submited')
       
    } 
    else {
        repeat_password_field.style.border = "2px solid red";
        submit_btn.style.backgroundColor = "red";
        submit_btn.style.Color = "white";
        alert ('plzz check your password')
    }

console.log(username_field)
console.log(firstname_field)
console.log(lastname_field)
console.log(email_field)
console.log(password_field)
console.log(repeat_password_field ) 

username_field =' '
firstname_field =' '
lastname_field =' '
email_field =' '
password_field =' '
repeat_password_field =' '
}