// --- Validació element template. ---
if (!("content" in document.createElement("template"))) {
    alert("El teu navegador no suporta l’element <template>. Fes servir un més modern.");
}

const STORAGE_KEY = "treatments";

const CURRENT_PACIENT_ID = "pac001"; 

const addBtn = document.getElementById("addTr");
const nameInput = document.getElementById("trName");
const dateInput = document.getElementById("trDate");
const tbody = document.getElementById("trList");
const alertBox = document.getElementById("alertBox");


const tmpl = document.getElementById("treatmentRow");
if (tmpl?.content) renderList();


function loadTreatments() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}
function saveTreatments(arr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}
function showAlert(msg, type = "danger") {
  alertBox.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${msg}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>`;
  setTimeout(() => (alertBox.innerHTML = ""), 3000);
}

// --- renderitzar ---
function renderList() {
  const list = loadTreatments();
  tbody.innerHTML = "";

  list.forEach(tr => {
    const clone = tmpl.content.cloneNode(true);
    
    clone.querySelector(".trPacId").textContent = tr.idPac; 
    clone.querySelector(".trId").textContent = tr.idTr;
    clone.querySelector(".trName").value = tr.name;
    clone.querySelector(".trDate").value = tr.date;

    // Validació i guardat
    clone.querySelector(".saveTr").addEventListener("click", () => {
      const newName = clone.querySelector(".trName").value.trim();
      const newDate = clone.querySelector(".trDate").value;

      if (!newName || newName.length < 1) {
        showAlert("El nom ha de tenir almenys 1 caràcters.");
        return;
      }
      if (newName.length > 40) {
        showAlert("El nom no pot superar els 40 caràcters.");
        return;
      }
      if (!newDate) {
        showAlert("La data és obligatòria.");
        return;
      }
      if (new Date(newDate) > new Date()) {
        showAlert("La data no pot ser futura.");
        return;
      }

      tr.name = newName;
      tr.date = newDate;
      saveTreatments(list);
      showAlert("Tractament actualitzat correctament ✅", "success");
    });

    // Eliminar
    clone.querySelector(".deleteTr").addEventListener("click", () => {
      const updated = list.filter(t => t.idTr !== tr.idTr);
      saveTreatments(updated);
      renderList();
      showAlert("Tractament eliminat 🗑️", "warning");
    });

    tbody.appendChild(clone);
  });
}

// --- Afegir nou ---
addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const date = dateInput.value;

  if (!name || name.length < 1) {
    showAlert("Introdueix un nom vàlid (mínim 1 caràcters).");
    return;
  }
  if (name.length > 50) {
    showAlert("El nom no pot superar els 50 caràcters.");
    return;
  }
  if (!date) {
    showAlert("La data és obligatòria.");
    return;
  }
  if (new Date(date) > new Date()) {
    showAlert("La data no pot ser futura.");
    return;
  }

  const list = loadTreatments();
  const idTr = "tr" + Date.now();
    
  list.push({ idTr, idPac: CURRENT_PACIENT_ID, name, date }); 
  saveTreatments(list);

  nameInput.value = "";
  dateInput.value = "";
  showAlert("Tractament afegit amb èxit 🎉", "success");
  renderList();
});

// --- render inicial (després de definir tmpl) ---
if (tmpl?.content) renderList();