const TaskList = ({ tasks, deleteTask, editTask, toggleTask }) => {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "400px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      {tasks.map((task) => (
        <div
          key={task.id}
          style={{
            backgroundColor: "#d8dfe6",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            color: "#222",
          }}
        >
          <h3
            style={{
              marginBottom: "8px",
              textDecoration: task.completed ? "line-through" : "none",
            }}
          >
            {task.title}
          </h3>
          <p style={{ marginBottom: "10px" }}>
            {task.completed ? "Completed ✅" : "Pending"}
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <button
              onClick={() => toggleTask(task.id)}
              style={{
                backgroundColor: task.completed ? "#ffc107" : "#28a745",
                border: "none",
                color: "#fff",
                padding: "8px 14px",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {task.completed ? "Mark as Pending" : "Mark as Done"}
            </button>

            <button
              onClick={() => {
                const newTitle = prompt("Edit task:", task.title);
                if (newTitle) editTask(task.id, newTitle);
              }}
              style={{
                backgroundColor: "#ff7b00",
                border: "none",
                color: "#fff",
                padding: "8px 14px",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              ✏️ Edit
            </button>

            <button
              onClick={() => deleteTask(task.id)}
              style={{
                backgroundColor: "#000",
                border: "none",
                color: "#fff",
                padding: "8px 14px",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
