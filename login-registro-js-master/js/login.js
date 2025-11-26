const loginForm = document.querySelector('#loginForm')
loginForm.addEventListener('submit', (e)=>{
    e.preventDefault()
    const email = document.querySelector('#email').value
    const password = document.querySelector('#password').value
    const Pacientes = JSON.parse(localStorage.getItem('pacientes')) || []
    const validpaciente = Pacientes.find(paciente => paciente.email === email && paciente.password === password)
    if(!validpaciente){
        return alert('Email y/o contraseña incorrectos!')
    }
    alert(`Bienvenido ${validpaciente.name}`)
    localStorage.setItem('login_success', JSON.stringify(validpaciente))
    window.location.href = 'index.html'   

})