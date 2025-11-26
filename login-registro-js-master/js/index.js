const paciente = JSON.parse(localStorage.getItem('login_success')) || false
if(!paciente){
    window.location.href = 'login.html'
}
const aboutme= document.querySelector('#aboutme')
aboutme.addEventListener('click', ()=>{
    window.location.href = 'aboutme.html'
})
const myprofile= document.querySelector('#myprofile')
myprofile.addEventListener('click', ()=>{
    window.location.href = 'myprofile.html'
})
const mytreatments= document.querySelector('#mytreatments')
mytreatments.addEventListener('click', ()=>{
    window.location.href = 'mytreatments.html'
})

const logout = document.querySelector('#logout')
logout.addEventListener('click', ()=>{
    alert('Hasta pronto!')
    localStorage.removeItem('login_success')
    window.location.href = 'login.html'
})