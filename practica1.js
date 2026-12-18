var precioApunte = 5;
var tituloApunte = "Apuntes de Historia";
var estaDisponible = true;

document.write(tituloApunte + "<br>");
document.write("Precio por apunte: " + precioApunte + " €<br>");
document.write("Disponible: " + estaDisponible + "<br>");

var precioUnitario = 5;
var cantidadApuntes = parseInt(prompt("Cantidad de Apuntes"));
var costeTotal = precioUnitario * cantidadApuntes;

var resumen = "El coste total de tus apuntes es: " + costeTotal + " euros.";
document.write(resumen + "<br>");

function escribe() {
    var campo = document.getElementsByName('cuadro1')[0];
    if (campo) {
        var textoIngresado = campo.value;
        if (textoIngresado == "") {
            alert("Elige un tema de la lista.");
        } else {
            document.getElementById('resultados').innerHTML =
                "Has elegido el tema: " + textoIngresado + " – Apunte añadido al carrito.";
        }
    } else {
        alert("No se encontró el campo 'cuadro1' en el formulario.");
    }
}

function confirmarCompra() {
    var campo = document.getElementsByName('cuadro1')[0];
    var tema = campo ? campo.value : "";

    if (tema == "") {
        alert("Elige un tema antes de confirmar.");
    } else {
        alert("¡Compra confirmada!\nTema: " + tema + "\nTotal: " + costeTotal + " €");
    }
}   