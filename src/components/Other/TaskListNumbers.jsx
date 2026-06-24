import { TaskCount } from "./TaskCount";

const TaskListNumbers = ({ data }) => {
  const taskCounts = TaskCount(data.tasks);

  const taskList = [
    {
      title: "New Tasks",
      style: "bg-sky-200 text-sky-700",
      count: taskCounts.newTask,
    },
    {
      title: "Completed Tasks",
      style: "bg-emerald-200 text-emerald-700",
      count: taskCounts.completed,
    },
    {
      title: "Active Tasks",
      style: "bg-yellow-200 text-yellow-700",
      count: taskCounts.active,
    },
    {
      title: "Failed Tasks",
      style: "bg-red-200 text-red-700",
      count: taskCounts.failed,
    },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 mt-10 gap-4 md:gap-6">
      {taskList.map((ele, i) => (
        <div key={i} className={`rounded-xl py-6 px-9 ${ele.style}`}>
          <h2 className="text-3xl font-bold">{ele.count}</h2>
          <h3 className="text-xl mt-0.5  font-medium">{ele.title}</h3>
        </div>
      ))}
    </div>
  );
};

export default TaskListNumbers;
