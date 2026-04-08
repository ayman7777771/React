const CTache = ({ task, onToggle, onDelete }) => {
  return (
    <li>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={(e) => onToggle(task.id, e.target.checked)}
      />
      <label
        style={{
          marginLeft: "8px",
          marginRight: "8px",
          textDecoration: task.completed ? "line-through" : "none",
        }}
      >
        {task.description}
      </label>
      <button onClick={() => onDelete(task.id)}>Supprimer</button>
    </li>
  );
};

export default CTache;
