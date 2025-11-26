const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const selectElement = document.getElementById('bloodtype');
bloodTypes.forEach(type => {
const option = document.createElement('option');
option.value = type;
option.textContent = type;
selectElement.appendChild(option);
        });
const signupForm = document.querySelector('#signupForm')
signupForm.addEventListener('submit', (e)=>{
    e.preventDefault()
    const name = document.querySelector('#name').value
    const email = document.querySelector('#email').value
    const password = document.querySelector('#password').value
    const confirmPassword = document.querySelector('#confirmPassword').value
    const birthdate = document.querySelector('#birthdate').value 
    const bloodtype= document.querySelector('#bloodtype').value

    if (name.length > 50){
        return alert('El nombre no puede ser mayor a 50 caracteres!')
    }
    if(!email.includes('@')){
        return alert('El email no es valido!')
    }
    if(password.length < 8 ){
        return alert('La contraseña debe tener al menos 8 caracteres!')
    }
    if (!/[a-zA-Z]/.test(password)) {
        return alert('La contrasenya ha de contenir almenys una lletra (A-Z o a-z).')
    }
    if (!/[0-9]/.test(password)) {
        return alert('La contrasenya ha de contenir almenys un número (0-9).')
    }
    if(password !== confirmPassword){
        return alert('Las contraseñas no coinciden!')
    }
    if (new Date(birthdate) > new Date()) {
        return alert("La data no pot ser futura.");
        return;
      }


    const Pacientes = JSON.parse(localStorage.getItem('pacientes')) || []
    const ispacienteRegistered = Pacientes.find(Paciente => Paciente.email === email)
    if(ispacienteRegistered){
        return alert('El paciente ya esta registado!')
    }

    Pacientes.push({name: name, email: email, password: password, birthdate: birthdate, bloodtype: bloodtype})
    localStorage.setItem('pacientes', JSON.stringify(Pacientes))
    alert('Registro Exitoso!')
    window.location.href = 'login.html'

})