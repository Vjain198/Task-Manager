import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteTask, toggleTask } from "../features/taskSlice";
import "../App";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const { filters } = useSelector((state) => state.task);
  return (
    <div className="task-container">
      <div className={`task-text ${task.completed ? "completed" : ""}`}>
        {task.text}
      </div>
      <div className="btn-container">
        <button
          className="done-btn"
          onClick={() => dispatch(toggleTask(task.id))}
        >
          {task.completed ? "Undo" : "Done"}
        </button>
        {filters !== "Deleted" && (
          <button
            className="delete-btn"
            onClick={() => dispatch(deleteTask(task.id))}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default Task;
