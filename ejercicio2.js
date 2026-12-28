document.addEventListener("DOMContentLoaded", function() {
    console.log("La página se ha cargado correctamente");


document.getElementById("btn3").addEventListener("click", function() {
    alert("dije con cuidado angel");
    console.log("alerta mostrada correctamente");
});



document.getElementById("btn2").addEventListener("click", function() {
    document.getElementById("parrafo2").textContent = "¡Texto actualizado con Javascript!";
    console.log("texto mostrado correctamente");

});


console.log("pagina cargada correctamente");

})