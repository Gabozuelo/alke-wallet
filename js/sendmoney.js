var saldo = parseFloat(localStorage.getItem("saldo")) || 0;
document.getElementById("saldoDisplay").innerText = "$" + saldo.toFixed(2);

var contactos = JSON.parse(localStorage.getItem("contactos")) || [
    { nombre: "Ana García", email: "ana@email.com" },
    { nombre: "Carlos López", email: "carlos@email.com" },
    { nombre: "María Torres", email: "maria@email.com" }
];

if (!localStorage.getItem("contactos")) {
    localStorage.setItem("contactos", JSON.stringify(contactos));
}

function renderizarContactos() {
    var lista = document.getElementById("listaContactos");
    lista.innerHTML = "";

    for (var i = 0; i < contactos.length; i++) {
        var li = document.createElement("li");
        li.className = "contacto-item";
        li.innerHTML = contactos[i].nombre + '<br><span class="contacto-email">' + contactos[i].email + '</span>';
        li.setAttribute("data-nombre", contactos[i].nombre);
        li.onclick = function() {
            document.getElementById("destinatario").value = this.getAttribute("data-nombre");
        };
        lista.appendChild(li);
    }
}

renderizarContactos();

$("#buscarContacto").on("input", function() {
    var texto = $(this).val().toLowerCase();
    var sugerencias = $("#sugerenciasContacto");
    sugerencias.empty();

    if (texto.length === 0) {
        sugerencias.slideUp();
        return;
    }

    var encontrados = [];
    for (var i = 0; i < contactos.length; i++) {
        if (contactos[i].nombre.toLowerCase().indexOf(texto) !== -1) {
            encontrados.push(contactos[i]);
        }
    }

    if (encontrados.length > 0) {
        for (var j = 0; j < encontrados.length; j++) {
            var li = $("<li></li>");
            li.addClass("sugerencia-item");
            li.text(encontrados[j].nombre);
            li.attr("data-nombre", encontrados[j].nombre);
            li.on("click", function() {
                $("#destinatario").val($(this).attr("data-nombre"));
                $("#buscarContacto").val($(this).attr("data-nombre"));
                sugerencias.slideUp();
            });
            sugerencias.append(li);
        }
        sugerencias.slideDown();
    } else {
        sugerencias.slideUp();
    }
});

document.getElementById("agregarContactoForm").addEventListener("submit", function(event) {
    event.preventDefault();

    var nombre = document.getElementById("nuevoContactoNombre").value;
    var email = document.getElementById("nuevoContactoEmail").value;

    if (nombre === "" || email === "") {
        $("#mensajeContacto").removeClass("alert-success").addClass("alert-danger");
        $("#mensajeContacto").text("Completá todos los campos.").fadeIn();
        return;
    }

    contactos.push({ nombre: nombre, email: email });
    localStorage.setItem("contactos", JSON.stringify(contactos));
    renderizarContactos();

    $("#mensajeContacto").removeClass("alert-danger").addClass("alert-success");
    $("#mensajeContacto").text("Contacto agregado: " + nombre).fadeIn();

    document.getElementById("nuevoContactoNombre").value = "";
    document.getElementById("nuevoContactoEmail").value = "";
});

document.getElementById("sendMoneyForm").addEventListener("submit", function(event) {
    event.preventDefault();

    var destinatario = document.getElementById("destinatario").value;
    var monto = parseFloat(document.getElementById("montoEnvio").value);

    if (destinatario === "") {
        $("#mensajeEnvio").removeClass("alert-success").addClass("alert-danger");
        $("#mensajeEnvio").text("Seleccioná un destinatario.").fadeIn();
        return;
    }

    if (isNaN(monto) || monto <= 0) {
        $("#mensajeEnvio").removeClass("alert-success").addClass("alert-danger");
        $("#mensajeEnvio").text("Ingresá un monto válido.").fadeIn();
        return;
    }

    if (monto > saldo) {
        $("#mensajeEnvio").removeClass("alert-success").addClass("alert-danger");
        $("#mensajeEnvio").text("Saldo insuficiente.").fadeIn();
        return;
    }

    saldo = saldo - monto;
    localStorage.setItem("saldo", saldo);

    var transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];
    transacciones.push({
        fecha: new Date().toLocaleDateString(),
        tipo: "Envío",
        detalle: "Transferencia a " + destinatario,
        monto: -monto
    });
    localStorage.setItem("transacciones", JSON.stringify(transacciones));

    $("#saldoDisplay").text("$" + saldo.toFixed(2));
    $("#mensajeEnvio").removeClass("alert-danger").addClass("alert-success");
    $("#mensajeEnvio").text("Enviaste $" + monto.toFixed(2) + " a " + destinatario + ".").fadeIn();

    document.getElementById("destinatario").value = "";
    document.getElementById("montoEnvio").value = "";
    document.getElementById("buscarContacto").value = "";
});
