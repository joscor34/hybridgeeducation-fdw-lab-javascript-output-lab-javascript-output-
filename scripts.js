console.log("Hola Mundo Desde La Consola")

document.getElementById("btnCambiar").addEventListener("click", function () {
    document.getElementById("mensaje").textContent = "¡Texto actualizado con Javascript!";
});

document.getElementById('btnNombre').addEventListener('click', function() {
    alert('Santiago Rosas Yescas');
});