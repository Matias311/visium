const botonGuardar = document.getElementById("GuardarReceta");

botonGuardar.addEventListener("click", function() {
const esfera = document.getElementById("esfera").value;
const cilindro = document.getElementById("cilindro").value;
const eje = document.getElementById("eje").value;
const adicion = document.getElementById("adicion").value;
const pupilarLejos = document.getElementById("pupilarLejos").value;
const pupilarCerca = document.getElementById("pupilarCerca").value;
const observaciones = document.getElementById("observaciones").value;
const material = document.getElementById("material").value;

const esfera1 = document.getElementById("esfera1").value;
const cilindro1 = document.getElementById("cilindro1").value;
const eje1 = document.getElementById("eje1").value;

localStorage.setItem("esfera", esfera);
localStorage.setItem("cilindro", cilindro);
localStorage.setItem("eje", eje);
localStorage.setItem("adicion", adicion);
localStorage.setItem("pupilarLejos", pupilarLejos);
localStorage.setItem("pupilarCerca", pupilarCerca);
localStorage.setItem("observaciones", observaciones);
localStorage.setItem("material", material);
//ojo 
localStorage.setItem("esfera1", esfera1);
localStorage.setItem("cilindro1", cilindro1);
localStorage.setItem("eje1", eje1);
alert("Temporalmente en el navegador");


    window.location.href = "ficha_clinica.html";
});




