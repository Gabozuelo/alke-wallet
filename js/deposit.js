var saldo = parseFloat(localStorage.getItem("saldo")) || 0;
document.getElementById("saldoDisplay").innerText = "$" + saldo.toFixed(2);

var depositForm = document.getElementById("depositForm");

depositForm.addEventListener("submit", function(event) {
    event.preventDefault();

    var montoInput = document.getElementById("montoDeposito");
    var monto = parseFloat(montoInput.value);

    if (isNaN(monto) || monto <= 0) {
        $("#mensajeDeposito").removeClass("alert-success").addClass("alert-danger");
        $("#mensajeDeposito").text("Ingresá un monto válido.").fadeIn();
        return;
    }

    saldo = saldo + monto;
    localStorage.setItem("saldo", saldo);

    var transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];
    transacciones.push({
        fecha: new Date().toLocaleDateString(),
        tipo: "Depósito",
        detalle: "Depósito de fondos",
        monto: monto
    });
    localStorage.setItem("transacciones", JSON.stringify(transacciones));

    $("#saldoDisplay").text("$" + saldo.toFixed(2));
    $("#mensajeDeposito").removeClass("alert-danger").addClass("alert-success");
    $("#mensajeDeposito").text("Depósito de $" + monto.toFixed(2) + " realizado.").fadeIn();

    montoInput.value = "";
});
