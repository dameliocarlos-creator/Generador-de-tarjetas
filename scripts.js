
const btnGenerar = document.getElementById('btnGenerar');
const gallery = document.getElementById('gallery');
const profileForm = document.getElementById('profileForm');

const inputNombre = document.getElementById('inputNombre');
const inputCargo = document.getElementById('inputCargo');
const inputColor = document.getElementById('inputColor');

const previewNombre = document.getElementById('previewNombre');
const previewCargo = document.getElementById('previewCargo');
const previewCard = document.getElementById('previewCard');

inputNombre.addEventListener('input', () => {
    previewNombre.innerText = inputNombre.value;
});

inputCargo.addEventListener('input', () => {
    previewCargo.innerText = inputCargo.value;
});

inputColor.addEventListener('input', () => {
    previewCard.style.backgroundColor = inputColor.value;
});

btnGenerar.addEventListener('click', (e) => {
    if(inputNombre.value === "" || inputCargo.value === "") {
        alert("Por favor, llena los campos antes de generar.");
        return;
    }
    const tarjetaFijada = document.createElement('div');
    tarjetaFijada.classList.add('card');
    tarjetaFijada.style.backgroundColor = inputColor.value;
    
    tarjetaFijada.innerHTML = `
        <h2>${inputNombre.value}</h2>
        <p>${inputCargo.value}</p>
    `;

    gallery.appendChild(tarjetaFijada);

    profileForm.reset();
    previewNombre.innerText = "Nombre";
    previewCargo.innerText = "Cargo";
    previewCard.style.backgroundColor = "#ffffff";
});