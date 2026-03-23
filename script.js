const password =document.getElementById("password");
const message =document.getElementById("message");
const strength =document.getElementById("strength");
const submitButton =document.querySelector("button");

password.addEventListener("input",function(){
    const passwordValue=password.value;
    const passwordLength=passwordValue.length;

    let strengthValue = '';
    let strengthScore = 0;

    if (passwordValue.length >= 8) strengthScore++;
    if (/[a-z]/.test(passwordValue)) strengthScore++;
    if (/[A-Z]/.test(passwordValue)) strengthScore++;
    if (/[0-9]/.test(passwordValue)) strengthScore++;
    if (/[^A-Za-z0-9]/.test(passwordValue)) strengthScore++;
   function getStrengthMessage(score) {
    if (passwordValue.length < 6) {
    return "⚠️ Too short! Minimum 8 characters required.";
    }
    if (score <= 2) {
        return "😢 Weak - Try adding numbers, uppercase & special characters!";
    } 
    else if (score <= 4) {
        return "🙂 Medium - Getting there! Add a special character for more strength.";
    } 
    else {
        return "💪 Strong - Awesome! Your password is secure.";
    }
}

    
    strength.textContent = getStrengthMessage(strengthScore);
    // color change
    if (strengthScore <= 2) {
    strength.style.color = "red";
    } 
    else if (strengthScore <= 4) {
    strength.style.color = "orange";
    } 
    else {
    strength.style.color = "green";
    }
    message.style.display ="block";
});

submitButton.addEventListener("click",function(){
    const passwordType=password.getAttribute('type');

    if(passwordType === 'password'){
        password.setAttribute('type','text');
    }
    else {
        password.setAttribute('type','password');
    }
});