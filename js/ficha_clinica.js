document.addEventListener("DOMContentLoaded", function() {

    function cargarDatos(idElemento) {
        const dato = localStorage.getItem(idElemento);
        if (dato) {
            const span = document.getElementById(idElemento);
            span.textContent = dato;
            span.classList.remove("empty-data");
        }
    }
    cargarDatos("esfera");
    cargarDatos("cilindro");
    cargarDatos("eje");
    cargarDatos("adicion");
    cargarDatos("pupilarLejos");
    cargarDatos("pupilarCerca");
    cargarDatos("observaciones");
    cargarDatos("material");
    //ojo 
    cargarDatos("esfera1");
    cargarDatos("cilindro1");
    cargarDatos("eje1");

});