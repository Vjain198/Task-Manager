import React from "react";
import { useSelector } from "react-redux";
import Task from "./Task";
import "../App";

const TaskList = () => {
  const { items, filters, deletedItems } = useSelector((state) => state.task);

  const filteredArr = [];

  switch (filters) {
    case "All":
      filteredArr.push(...items);
      break;
    case "Completed": {
      const completedArr = items.filter((item) => item.completed);
      filteredArr.push(...completedArr);
      break;
    }
    case "Deleted": {
      filteredArr.push(...deletedItems);
      break;
    }
    default:
      filteredArr.push([]);
      break;
  }

  return (
    <div className="task-list">
      {filteredArr.length > 0 ? (
        filteredArr?.map((item) => {
          return <Task task={item} key={item.id} />;
        })
      ) : (
        <p>No Task Found !</p>
      )}
    </div>
  );
};

export default TaskList;
