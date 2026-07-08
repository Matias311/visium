const STORAGE_KEY = 'visium-nuevo-paciente';

const campos = ['nombre', 'rut', 'fecha', 'telefono', 'email'];
const progresoCampos = ['nombre', 'rut', 'fecha', 'sexo', 'telefono', 'email', 'motivo'];
const checks = ['diabetes', 'hipertension', 'glaucoma'];

function leerDatos() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
        return {};
    }
}

function guardarDatos() {
    const datos = {};
    campos.forEach(function (id) {
        datos[id] = document.getElementById(id).value;
    });
    datos.sexo = document.getElementById('sexo').value;
    datos.alergias = obtenerAlergias();
    datos.condiciones = {};
    checks.forEach(function (id) {
        datos.condiciones[id] = document.getElementById(id).checked;
    });
    datos.motivo = document.getElementById('motivo').value;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(datos));
    actualizarProgreso();
}

function actualizarProgreso() {
    const total = progresoCampos.length;
    const completados = progresoCampos.filter(function (id) {
        return document.getElementById(id).value.trim() !== '';
    }).length;
    document.getElementById('progreso-texto').textContent =
        completados + ' de ' + total + ' campos completados';
    document.getElementById('progreso-bar').style.width = (completados / total * 100) + '%';
}

function obtenerAlergias() {
    return Array.from(document.querySelectorAll('#tags .tag')).map(function (tag) {
        return tag.dataset.alergia;
    });
}

function crearTag(nombre) {
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.dataset.alergia = nombre;
    tag.textContent = nombre + ' \u00d7';
    tag.addEventListener('click', function () {
        tag.remove();
        guardarDatos();
    });
    document.getElementById('tags').appendChild(tag);
}

function cargarFormulario() {
    const datos = leerDatos();
    campos.forEach(function (id) {
        if (datos[id]) document.getElementById(id).value = datos[id];
    });
    if (datos.sexo) document.getElementById('sexo').value = datos.sexo;
    if (datos.alergias && datos.alergias.length) {
        document.getElementById('tags').innerHTML = '';
        datos.alergias.forEach(crearTag);
    }
    if (datos.condiciones) {
        checks.forEach(function (id) {
            document.getElementById(id).checked = !!datos.condiciones[id];
        });
    }
    if (datos.motivo) document.getElementById('motivo').value = datos.motivo;
    actualizarProgreso();
}

document.addEventListener('DOMContentLoaded', function () {
    cargarFormulario();

    campos.forEach(function (id) {
        document.getElementById(id).addEventListener('input', guardarDatos);
    });
    document.getElementById('sexo').addEventListener('change', guardarDatos);
    document.getElementById('motivo').addEventListener('input', guardarDatos);
    checks.forEach(function (id) {
        document.getElementById(id).addEventListener('change', guardarDatos);
    });

    document.querySelectorAll('#tags .tag').forEach(function (tag) {
        const nombre = tag.textContent.replace('\u00d7', '').trim();
        tag.dataset.alergia = nombre;
        tag.addEventListener('click', function () {
            tag.remove();
            guardarDatos();
        });
    });

    document.getElementById('alergia-input').addEventListener('keydown', function (e) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        const valor = e.target.value.trim();
        if (!valor) return;
        if (!obtenerAlergias().includes(valor)) crearTag(valor);
        e.target.value = '';
        guardarDatos();
    });

    document.getElementById('btn-cancelar').addEventListener('click', function () {
        if (!confirm('¿Desea cancelar y borrar los datos del formulario?')) return;
        localStorage.removeItem(STORAGE_KEY);
        location.reload();
    });
});
