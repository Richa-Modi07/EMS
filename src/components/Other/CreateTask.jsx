// import React, { useContext, useState } from "react";
// import { AuthContext } from "../../context/AuthProvider";

import { useState } from "react";

const CreateTask = () => {
  // const [userData, setUserData] = useContext(AuthContext);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");
  const [taskDescription, setTaskDescription] = useState("");

  // const [newTask, setNewTask] = useState({});

  const submitHandler = (e) => {
    e.preventDefault();
    const task = {
      taskTitle,
      taskDescription,
      taskDate,
      category,
      newTask: true,
      active: false,
      failed: false,
      completed: false,
    };

    // setNewTask({
    //   taskTitle,
    //   taskDescription,
    //   taskDate,
    //   category,
    //   newTask: true,
    //   active: false,
    //   failed: false,
    //   completed: false,
    // });
    //   const data = userData;
    //   data.forEach(function (elem) {
    //     if (asignTo == elem.firstName) {
    //       elem.tasks.push(newTask);
    //       elem.taskCounts.newTask = elem.taskCounts.newTask + 1;
    //     }
    //   });
    //   setUserData(data);
    console.log(task);
    setTaskTitle("");
    setCategory("");
    setAssignTo("");
    setTaskDate("");
    setTaskDescription("");
  };

  return (
    <div className="flex justify-start">
      <form onSubmit={submitHandler} className="flex flex-col">
        <InputField
          title="Task title"
          placeholder="Make a UI design"
          id="title"
          inputType="text"
          value={taskTitle}
          onChange={(e) => {
            setTaskTitle(e.target.value);
          }}
        />
        <InputField
          title="Date"
          id="date"
          inputType="date"
          value={taskDate}
          onChange={(e) => {
            setTaskDate(e.target.value);
          }}
        />
        <InputField
          title="Assign to"
          placeholder="employee name"
          id="assignTo"
          inputType="text"
          value={assignTo}
          onChange={(e) => {
            setAssignTo(e.target.value);
          }}
        />
        <InputField
          title="Category"
          placeholder="design, dev, etc"
          id="category"
          inputType="text"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
          }}
        />
        <div className="flex gap-x-2 items-start mb-4 md:mb-6 w-full">
          <label
            htmlFor="description"
            className="min-w-20 md:min-w-30 text-base md:text-lg font-semibold text-gray-800"
          >
            Description
          </label>
          <textarea
            name="description"
            id="description"
            cols={45}
            value={taskDescription}
            onChange={(e) => {
              setTaskDescription(e.target.value);
            }}
            className="text-base md:text-lg py-2 px-4 rounded outline-none bg-transparent border border-gray-900"
          ></textarea>
        </div>

        <div className="w-full flex items-center justify-center">
          <button className="bg-emerald-500 py-3 hover:bg-emerald-600 px-6 rounded text-lg text-white font-semibold cursor-pointer">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};
export default CreateTask;

const InputField = ({ placeholder, id, inputType, value, onChange, title }) => {
  return (
    <div className="flex gap-x-2 items-start mb-4 md:mb-6 w-full">
      <label
        htmlFor={id}
        className="min-w-20 md:min-w-30 text-base md:text-lg font-semibold text-gray-800"
      >
        {title}
      </label>
      <input
        required
        name={id}
        id={id}
        value={value}
        onChange={onChange}
        className="text-base md:text-lg py-2 px-2 w-4/5 max-w-95 md:max-w-105 rounded outline-none bg-transparent border border-gray-900"
        type={inputType}
        placeholder={placeholder}
      />
    </div>
  );
};
