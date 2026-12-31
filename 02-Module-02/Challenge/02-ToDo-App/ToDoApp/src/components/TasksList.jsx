const TasksList = ({ tasks, handleComplete, handleDelete, handleEdit }) => {
  return (
    <div>
      {tasks.map((task) => (
        <div key={task.id}>
          <p>{task.title}</p>
          {task.isCompleted ? "Complete aa bai" : "Pending"}
          <button
            onClick={() => handleComplete(task.id)}
            disabled={task.isCompleted}
          >
            Complete
          </button>
          <button onClick={() => handleDelete(task.id)}>Delete</button>
          <button onClick={() => handleEdit(task.id)}>Edit</button>
          {task.isEditing === true ? (
            <input
              value={task.title}
              onChange={(e) => console.log(e.target.value)}
            />
          ) : (
            task.title
          )}
        </div>
      ))}
    </div>
  );
};

export default TasksList;
