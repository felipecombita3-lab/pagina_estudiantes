export default function TareaItem({ tarea, alCambiar, alEliminar }) {
  return (
    <li>
      <span
        style={{
          textDecoration: tarea.hecha ? "line-through" : "none",
        }}
      >
        {tarea.texto}
      </span>

      <button type="button" onClick={() => alCambiar(tarea.id)}>
        {tarea.hecha ? "Desmarcar" : "Completar"}
      </button>

      <button type="button" onClick={() => alEliminar(tarea.id)}>
        Eliminar
      </button>
    </li>
  );
}
