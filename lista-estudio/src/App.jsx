import { useState } from "react";
import TareaItem from "./TareaItem.jsx";

const tareasIniciales = [
  { id: 1, texto: "Repasar HTML", hecha: false },
  { id: 2, texto: "Practicar CSS", hecha: true },
];

export default function App() {
  const [tareas, setTareas] = useState(tareasIniciales);
  const [texto, setTexto] = useState("");

  // Contar las tareas pendientes
  const pendientes = tareas.filter((tarea) => !tarea.hecha).length;

  // Agregar una tarea
  function agregarTarea(evento) {
    evento.preventDefault();

    const textoLimpio = texto.trim();

    if (textoLimpio === "") {
      return;
    }

    const nuevaTarea = {
      id: crypto.randomUUID(),
      texto: textoLimpio,
      hecha: false,
    };

    setTareas((actuales) => [...actuales, nuevaTarea]);
    setTexto("");
  }

  // Cambiar el estado de una tarea
  function cambiarTarea(id) {
    setTareas((actuales) =>
      actuales.map((tarea) =>
        tarea.id === id ? { ...tarea, hecha: !tarea.hecha } : tarea,
      ),
    );
  }

  // Eliminar una tarea
  function eliminarTarea(id) {
    setTareas((actuales) => actuales.filter((tarea) => tarea.id !== id));
  }

  return (
    <main className="panel">
      <h1>Mi lista de estudio</h1>

      <form className="formulario" onSubmit={agregarTarea}>
        <label htmlFor="tarea">Nueva tarea</label>

        <input
          type="text"
          id="tarea"
          placeholder="Ej. Practicar JSX"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
        />

        <button type="submit">Agregar</button>
      </form>

      <p aria-live="polite">{pendientes} pendiente(s)</p>

      {tareas.length === 0 && <p>Aún no tienes tareas.</p>}

      <ul className="lista">
        {tareas.map((tarea) => (
          <TareaItem
            key={tarea.id}
            tarea={tarea}
            alCambiar={cambiarTarea}
            alEliminar={eliminarTarea}
          />
        ))}
      </ul>
    </main>
  );
}
