import Header from "../Other/Header";
import CreateTask from "../Other/CreateTask";
import AllTask from "../Other/AllTasks";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import TaskCard from "../Other/TaskCard";

const AdminDashboard = ({ setUserRole, data }) => {
  const { empData, setEmpData } = useContext(AuthContext);
  console.log(empData);

  return (
    <div className="h-screen w-full p-7 flex flex-col gap-y-4">
      <Header setUserRole={setUserRole} data={data} />
      <div className="flex flex-col items-center lg:items-start lg:flex-row lg:justify-between xl:justify-evenly gap-6">
        <CreateTask />
        <AllTask />
      </div>
      <div
        id="tasklist"
        className="flex items-start justify-start w-full py-1 mt-16 flex-col sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 "
      >
        {empData.map((emp) =>
          emp.tasks.map((task) => (
            <TaskCard key={`${emp.id}-${task.taskTitle}`} task={task} />
          )),
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
