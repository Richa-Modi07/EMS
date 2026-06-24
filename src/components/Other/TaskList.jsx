import TaskCard from "../TaskList/TaskCard";

const TaskList = ({ data }) => {
  return (
    <div
      id="tasklist"
      className="flex items-start justify-start w-full py-1 mt-16 flex-col sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 "
    >
      {data.tasks.map((task, i) => (
        <TaskCard task={task} key={i} />
      ))}
    </div>
  );
};

export default TaskList;
