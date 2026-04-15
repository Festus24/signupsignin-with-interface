const submitBtn = () => {
    let allUsers = JSON.parse(localStorage.getItem('users')) || []
    const firstNameValue = document.getElementById('firstName').value
    const lastNameValue = document.getElementById('lastName').value
    const emailValue = document.getElementById('email').value
    const passwordValue = document.getElementById('password').value

    const userObj = {firstNameValue, lastNameValue, emailValue, passwordValue}
    const found = allUsers.find(users => users.emailValue === userObj.emailValue && users.passwordValue === userObj.passwordValue)
    if(firstNameValue.trim() === '' || lastNameValue.trim() === '' || emailValue.trim() === '' || passwordValue === ''){
        alert('Input can not be empty')
    } 
    else{
        if (found){
            alert('user already exit')
            setTimeout(() => window.location.href = 'signin.html' ,1500)
        }

        else{
            allUsers.push(userObj)
        // console.log(allUsers);
            localStorage.setItem('users', JSON.stringify(allUsers))
            submit.innerText = '...loading'
            setTimeout(() => window.location.href = 'signin.html' ,1500)
        }
    }
    
}