const pacienteactual=JSON.parse(localStorage.getItem('login_success')) || null;
if(!pacienteactual){
    window.location.href = 'login.html'
}
const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const selectElement = document.getElementById('profile-bloodgroup');
bloodTypes.forEach(type => {
const option = document.createElement('option');
option.value = type;
option.textContent = type;
if (type === pacienteactual.bloodtype) {
                option.selected = true;
            }
selectElement.appendChild(option);
        });

function loadProfileData(patient) {
    
    document.getElementById('profile-id').value = patient.id;
    document.getElementById('profile-name').value = patient.name;
    document.getElementById('profile-email').value = patient.email;
    document.getElementById('profile-password').value = patient.password;
    document.getElementById('profile-birthdate').value = patient.birthdate;
}
loadProfileData(pacienteactual);


function validateProfile(data) {
    const errors = [];
    
    // 1. Nombre requerido
    if (!data.name || data.name.trim() === '') {
        errors.push("El Nombre es obligatorio.");
    }
    if (data.name.length > 50){
        errors.push('El nombre no puede ser mayor a 50 caracteres!');
    }
    if(data.password.length < 8 ){
        errors.push('La contraseña debe tener al menos 8 caracteres!');
    }
    if (!/[a-zA-Z]/.test(data.password)) {
        errors.push('La contrasenya ha de contenir almenys una lletra (A-Z o a-z).');
    }
    if (!/[0-9]/.test(data.password)) {
        errors.push('La contrasenya ha de contenir almenys un número (0-9).');
    }
    if (new Date(data.birthdate) > new Date()) {
        errors.push("La data no pot ser futura.");
        
      }
    // 2. Email válido
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        errors.push("El Email no tiene un formato válido.");
    }

    // 3. Fecha de nacimiento requerida
    if (!data.birthdate) {
        errors.push("La Fecha de Nacimiento es obligatoria.");
    } 

    
    
    return errors;
}

function handleProfileSave(event) {
    event.preventDefault(); 

    const id = document.getElementById('profile-id').value;
    const name = document.getElementById('profile-name').value;
    const email = document.getElementById('profile-email').value;
    const password = document.getElementById('profile-password').value;
    const birthdate = document.getElementById('profile-birthdate').value;
    const bloodGroup = document.getElementById('profile-bloodgroup').value;

    const updatedData = { id, name, email, password, birthdate, bloodGroup };

    const errors = validateProfile(updatedData);
    const messageContainer = document.getElementById('message-container');
    messageContainer.innerHTML = ''; 

    if (errors.length > 0) {
        
        messageContainer.innerHTML = '<ul>' + errors.map(err => `<li>${err}</li>`).join('') + '</ul>';
        messageContainer.style.color = 'red';
        return;
    } else {
    localStorage.setItem('login_success', JSON.stringify(updatedData));
    messageContainer.textContent = 'Perfil actualizado correctamente.';
    messageContainer.style.color = 'green';
    }
}

const profileForm = document.getElementById('profile-form');
        if (profileForm) {
            profileForm.addEventListener('submit', handleProfileSave);
        }
