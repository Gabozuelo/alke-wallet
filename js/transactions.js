var saldo = parseFloat(localStorage.getItem("saldo")) || 0;
document.getElementById("saldoDisplay").innerText = "$" + saldo.toFixed(2);

var transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];

function renderizarTransacciones() {
    var tbody = document.getElementById("tablaTransacciones");
    tbody.innerHTML = "";

    if (transacciones.length === 0) {
        document.getElementById("sinTransacciones").style.display = "block";
        return;
    }

    for (var i = transacciones.length - 1; i >= 0; i--) {
        var tr = document.createElement("tr");

        var tdFecha = document.createElement("td");
        tdFecha.innerText = transacciones[i].fecha;

        var tdTipo = document.createElement("td");
        tdTipo.innerText = transacciones[i].tipo;

        var tdDetalle = document.createElement("td");
        tdDetalle.innerText = transacciones[i].detalle;

        var tdMonto = document.createElement("td");
        if (transacciones[i].monto >= 0) {
            tdMonto.className = "monto-positivo";
            tdMonto.innerText = "+$" + transacciones[i].monto.toFixed(2);
        } else {
            tdMonto.className = "monto-negativo";
            tdMonto.innerText = "-$" + (transacciones[i].monto * -1).toFixed(2);
        }

        tr.appendChild(tdFecha);
        tr.appendChild(tdTipo);
        tr.appendChild(tdDetalle);
        tr.appendChild(tdMonto);
        tbody.appendChild(tr);
    }
}

renderizarTransacciones();
