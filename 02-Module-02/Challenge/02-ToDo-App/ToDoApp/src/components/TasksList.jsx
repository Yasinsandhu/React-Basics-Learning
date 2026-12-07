const TasksList = ({ tasks }) => {
  return (
    <div>
      {tasks.map((task) => (
        <div key={task.id}>
          <p>{task.title}</p>
          {task.isCompleted ? "Completed" : "Pending"}
          <button>Complete</button>
        </div>
      ))}
    </div>
  );
};

export default TasksList;
