const txtNombre = document.getElementById('nombre');
const txtPagoH = document.getElementById('pagoH');
const txtHoras = document.getElementById('horas');
const btnRegistrar = document.getElementById('registrar');
const Empleados = document.getElementById('Empleados');
const mensaje = document.getElementById('mensaje');

let contador = 0;

let totalPlanilla = 0;
let mayor = 0;
let nombreMayor = '';
let menor = Infinity;
let nombreMenor = '';

btnRegistrar.addEventListener('click', agregarEmpleado);

function agregarEmpleado() {
    const Nombre = txtNombre.value.trim();
    const PagoH = parseFloat(txtPagoH.value);
    const HorasB = parseFloat(txtHoras.value);

    if(Nombre === '' || isNaN(PagoH) || isNaN(HorasB)) {
        mensaje.textContent = '⚠️ Por favor, complete todos los campos.';
        return;
    }

    if(HorasB < 0 || PagoH < 0) {
        mensaje.textContent = '⚠️ Solo se aceptan valores positivos';
        return;
    }

    mensaje.textContent = '';

    let HorasN = HorasB;
    let HorasExtra = 0;

    if(HorasB > 40){
        HorasExtra = HorasB - 40;
        HorasN = 40;
    }
    
    let PagoExtra = HorasExtra * (PagoH * 2);
    let SalarioBase = HorasN * PagoH;    
    let SalarioTotal = PagoExtra + SalarioBase;
    
    totalPlanilla = totalPlanilla + SalarioTotal;

    if(SalarioTotal > mayor) {
        mayor = SalarioTotal;
        nombreMayor = Nombre;
    }

    if(SalarioTotal < menor) {
        menor = SalarioTotal;
        nombreMenor = Nombre;
    }

    contador++;

    document.getElementById('TotalPlanilla').textContent = totalPlanilla.toFixed(2);
    document.getElementById('mayor').textContent = `${nombreMayor} con ${mayor.toFixed(2)}`;
    document.getElementById('menor').textContent = `${nombreMenor} con ${menor.toFixed(2)}`;

    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${contador}</td>
        <td>${Nombre}</td>
        <td>${PagoH.toFixed(2)}</td>
        <td>${HorasN}</td>
        <td>${HorasExtra}</td>
        <td>${PagoExtra.toFixed(2)}</td>
        <td>${SalarioTotal.toFixed(2)}</td>
    `;
    Empleados.appendChild(fila);
    
    LimpiarCampos();
}

function LimpiarCampos() {
    txtNombre.value = '';
    txtPagoH.value = '';
    txtHoras.value = '';
    txtNombre.focus();
}