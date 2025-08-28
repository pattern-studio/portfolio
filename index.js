
const menuBtn = document.getElementById('menu');
const sideBar = document.querySelector('nav');
const links = document.querySelectorAll('ul li a')
const submitBtn = document.querySelector('#submit')
const submitPage = document.querySelector('.submitPage')

menuBtn.addEventListener('click', function(){
    sideBar.classList.toggle('sideBar-shown');
})

links.forEach(function(link){
    link.addEventListener('click', function(){
        sideBar.classList.remove('sideBar-shown');
    })
})

submitBtn.addEventListener('click', function(e){
    e.preventDefault();

    // Input DOM
    let inputName = document.querySelector('#inputName');
    let inputProjectName = document.querySelector('#inputProject');
    let inputEmail = document.querySelector('#inputEmail');

    // Result DOM
    let resultName = document.querySelector('#userName');
    let resultProjectName = document.querySelector('#projectName');
    let resultEmail = document.querySelector('#userEmail');

    const coverPage = document.querySelector('#cover')

    resultName.innerText = inputName.value;
    resultProjectName.innerText = inputProjectName.value;
    resultEmail.innerText = inputEmail.value;
    
    submitPage.style.visibility = 'visible';


})

document.querySelector('.thank').addEventListener('click', function(){
    submitPage.style.visibility = 'hidden'
})

const scrollBtn = document.querySelector('.fa-angle-up');

window.addEventListener('scroll', function(){
    if (this.window.pageYOffset > 1000){
        scrollBtn.style.visibility = 'visible'
    } else {
        scrollBtn.style.visibility = 'hidden'
    }
})

