// sistema de tareas usando closures
function crearTodoList() {
    let tareas = [];
    let id = 1;

    function agregarTarea(descripcion) {
        tareas.push({ id: id, descripcion: descripcion, completada: false });
        id++;
    }

    function completarTarea(idTarea) {
        for (let i = 0; i < tareas.length; i++) {
            if (tareas[i].id === idTarea) {
                tareas[i].completada = true;
            }
        }
    }

    function mostrarTareas(estado) {
        if (estado === 'completadas') {
            return tareas.filter((t) => t.completada);
        } else if (estado === 'pendientes') {
            return tareas.filter((t) => !t.completada);
        } else {
            return tareas;
        }
    }

    function estadisticas() {
        let total = tareas.length;
        let completadas = tareas.filter((t) => t.completada).length;
        let pendientes = total - completadas;
        return { total: total, completadas: completadas, pendientes: pendientes };
    }

    return {
        agregarTarea: agregarTarea,
        completarTarea: completarTarea,
        mostrarTareas: mostrarTareas,
        estadisticas: estadisticas,
    };
}

// ejecutable para Node.js
const todo = crearTodoList();
todo.agregarTarea('Pintar la casa');
todo.agregarTarea('Resolver ejercicios JS');
todo.completarTarea(1);
console.log('Tareas completadas:', todo.mostrarTareas('completadas'));
console.log('Tareas pendientes:', todo.mostrarTareas('pendientes'));
console.log('Estadísticas:', todo.estadisticas());
