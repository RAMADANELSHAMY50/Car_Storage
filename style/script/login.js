let email=document.querySelector('#email');
let password=document.querySelector('#password');
let btn_submit=document.querySelector('#btn-submit');
let eyeOpen=document.querySelector('#eyeOpen');
let eyeClose=document.querySelector('#eyeClose');

let login=[
    {
        email:'ramo@gmail.com',
        password:'1234'
    }
];


btn_submit.addEventListener('click',()=>{
    login.forEach((el)=>{
        let email_input=email.value;
        let password_input=password.value;

        let isValid = login.some(user =>
        user.email === email_input &&
        user.password === password_input
    );

    if (isValid) {
        window.location.href = "../pages/Dashboard.html";
    } else {
        alert('wrong email or password');
    }
    })

    email.value='';
    password.value='';
})

eyeOpen.addEventListener('click',()=>{
    password.type='text';
    eyeOpen.classList.add('d-none')
    eyeClose.classList.remove('d-none')
});

eyeClose.addEventListener('click',()=>{
    password.type='password';
    eyeClose.classList.add('d-none')
    eyeOpen.classList.remove('d-none')
});