


//Funcion card 

// Funcion agenda
function actualizarEstadoPaciente(idBadge, nuevoEstado) {
    const badge = document.getElementById(idBadge);
    if (!badge) return;

    // Limpiamos clases previas de estado
    badge.className = "badge-status"; 
    
    // Evaluamos el nuevo estado médico para asignar texto y color
    if (nuevoEstado === 'EN_CURSO') {
        badge.textContent = "EN CURSO";
        badge.classList.add("status-en-curso");
    } else if (nuevoEstado === 'COMPLETADO') {
        badge.textContent = "COMPLETADO";
        badge.classList.add("status-completado");
    }
}