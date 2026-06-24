import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { TaskCount } from "../Other/TaskCount";

const AllTasks = () => {
  const { empData } = useContext(AuthContext);
  console.log(empData);

  return (
    <div className="border-2 border-emerald-600 p-4 rounded flex flex-col gap-y-2">
      <div className="bg-red-400 py-2 px-4 flex justify-between rounded">
        <TableHeader data="Employee Name" />
        <TableHeader data="New Tasks" />
        <TableHeader data="Active Tasks" />
        <TableHeader data="Completed Tasks" />
        <TableHeader data="Failed Tasks" />
      </div>
      {empData &&
        empData.map((emp, i) => {
          const taskCounts = TaskCount(emp.tasks);

          return (
            <div
              key={i}
              className="border-2 border-emerald-500 py-2 px-4 flex justify-between rounded"
            >
              <TableData data={emp.firstName} style="text-black" />
              <TableData data={taskCounts.newTask} style="text-blue-600" />
              <TableData data={taskCounts.active} style="text-yellow-600" />
              <TableData data={taskCounts.completed} style="text-green-600" />
              <TableData data={taskCounts.failed} style="text-red-600" />
            </div>
          );
        })}
    </div>
  );
};

export default AllTasks;

const TableData = ({ data, style }) => {
  return <h5 className={`text-lg font-medium w-1/6 px-1 ${style}`}>{data}</h5>;
};

const TableHeader = ({ data }) => {
  return <h3 className="text-lg font-semibold w-1/6">{data}</h3>;
};
