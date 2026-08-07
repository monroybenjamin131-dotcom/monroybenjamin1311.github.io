let efectivo = 0;
let ingresosDia = 0;
let gastosDia = 0;
let historialEvolucion = [0];
let etiquetas = ["Inicio"];

function actualizarDashboard() {
  document.getElementById("saldo-efectivo").innerText = `Saldo actual: ${efectivo} Bs`;
  document.getElementById("ingresos-total").innerText = `Total: ${ingresosDia} Bs`;
  document.getElementById("gastos-total").innerText = `Total: ${gastosDia} Bs`;

  let totalGeneral = efectivo + ingresosDia - gastosDia;
  document.getElementById("total-general").innerText = `Total: ${totalGeneral} Bs`;

  historialEvolucion.push(totalGeneral);
  etiquetas.push(`Mov ${etiquetas.length}`);
  grafico.update();
}

function registrarEfectivo(monto) {
  efectivo += monto;
  actualizarDashboard();
}

function registrarIngreso(monto) {
  ingresosDia += monto;
  actualizarDashboard();
}

function registrarGasto(monto) {
  gastosDia += monto;
  actualizarDashboard();
}

// Gráfico con Chart.js
const ctx = document.getElementById('graficoEvolucion').getContext('2d');
const grafico = new Chart(ctx, {
  type: 'line',
  data: {
    labels: etiquetas,
    datasets: [{
      label: 'Evolución del Dinero',
      data: historialEvolucion,
      borderColor: 'green',
      fill: false
    }]
  }
});
