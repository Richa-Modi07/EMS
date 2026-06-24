const TaskCard = ({ task }) => {
  const variants = {
    failed: {
      statusStyle: "text-red-700 bg-red-200",
      status: "Failed",
    },
    active: {
      status: "Active",
      statusStyle: "text-yellow-700 bg-yellow-200",
      primaryButton: "Mark as Completed",
      secondaryButton: "Mark as Failed",
      onPrimaryClick: () => {
        console.log("Marked as completed");
      },
      onSecondaryClick: () => {
        console.log("Marked as failed");
      },
    },
    completed: {
      status: "Completed",
      statusStyle: "text-emerald-700 bg-emerald-200",
    },
    newTask: {
      status: "New",
      statusStyle: "text-sky-700 bg-sky-200",
      primaryButton: "Accept Task",
      onPrimaryClick: () => {
        console.log("Task Accepted");
      },
    },
  };

  var taskstyle;
  if (task.active) {
    taskstyle = variants.active;
  } else if (task.failed) {
    taskstyle = variants.failed;
  } else if (task.newTask) {
    taskstyle = variants.newTask;
  } else if (task.completed) {
    taskstyle = variants.completed;
  }

  return (
    <div className="w-full h-full max-w-100 p-6 bg-white rounded-xl shadow-2xl">
      <h2 className="text-xl font-semibold">{task.taskTitle}</h2>
      <div className="flex gap-x-2 items-center text-sm">
        <h4 className=" text-gray-600">{task.taskDate}</h4>
        <h3 className="bg-purple-200 px-3 py-1 rounded text-purple-700 font-semibold">
          {task.category}
        </h3>
        <h4
          className={`${taskstyle.statusStyle} px-3 py-1 rounded font-semibold`}
        >
          {taskstyle.status}
        </h4>
      </div>
      <p className="text-sm mt-2 text-gray-700">{task.taskDescription}</p>
      <div className="flex justify-between mt-6">
        {taskstyle.primaryButton && (
          <button
            className="bg-teal-200 rounded font-medium py-2 px-4 text-xs text-teal-800 cursor-pointer"
            onClick={taskstyle.onPrimaryClick}
          >
            {taskstyle.primaryButton}
          </button>
        )}
        {taskstyle.secondaryButton && (
          <button
            className="bg-rose-200 rounded font-medium py-2 px-4 text-xs text-rose-700 cursor-pointer"
            onClick={taskstyle.onSecondaryClick}
          >
            {taskstyle.secondaryButton}
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
