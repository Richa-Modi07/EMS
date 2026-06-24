export const TaskCount = (prop) => {
  const taskCounts = {
    active: 0,
    newTask: 0,
    completed: 0,
    failed: 0,
  };

  prop.forEach((ele) => {
    if (ele.active) {
      taskCounts.active++;
    }
    if (ele.newTask) {
      taskCounts.newTask++;
    }
    if (ele.completed) {
      taskCounts.completed++;
    }
    if (ele.failed) {
      taskCounts.failed++;
    }
  });

  return taskCounts;
};
