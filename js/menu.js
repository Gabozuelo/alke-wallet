var saldo = parseFloat(localStorage.getItem("saldo")) || 0;
document.getElementById("saldoDisplay").innerText = "$" + saldo.toFixed(2);

var transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];

function mostrarMovimientos() {
    var contenedor = document.getElementById("movimientosMenu");
    contenedor.innerHTML = "";

    if (transacciones.length === 0) {
        contenedor.innerHTML = '<p class="text-muted text-center">No hay movimientos registrados.</p>';
        return;
    }

    var inicio = transacciones.length - 1;
    var fin = transacciones.length - 5;
    if (fin < 0) fin = 0;

    for (var i = inicio; i >= fin; i--) {
        var claseMonto = transacciones[i].monto >= 0 ? "monto-positivo" : "monto-negativo";
        var textoMonto = transacciones[i].monto >= 0
            ? "+$" + transacciones[i].monto.toFixed(2)
            : "-$" + (transacciones[i].monto * -1).toFixed(2);

        var div = document.createElement("div");
        div.className = "mov-item";
        div.innerHTML =
            '<div class="mov-info">' +
                '<span class="mov-tipo">' + transacciones[i].detalle + '</span>' +
                '<span class="mov-fecha">' + transacciones[i].fecha + '</span>' +
            '</div>' +
            '<span class="' + claseMonto + '">' + textoMonto + '</span>';

        contenedor.appendChild(div);
    }
}

mostrarMovimientos();

$(document).ready(function() {
    $(".op-card").hide().fadeIn(600);
});
