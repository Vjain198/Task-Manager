import React from "react";
import "../App";
import { useDispatch, useSelector } from "react-redux";
import { filterTask } from "../features/taskSlice";

const TaskFilter = () => {
  const { filters } = useSelector((state) => state.task);

  const dispatch = useDispatch();
  return (
    <div className="filter-container">
      <div
        className={`all ${filters === "All" ? "active" : ""}`}
        onClick={() => dispatch(filterTask("All"))}
      >
        All
      </div>
      <div
        className={`complete ${filters === "Completed" ? "active" : ""}`}
        onClick={() => dispatch(filterTask("Completed"))}
      >
        Completed
      </div>
      <div
        className={`delete ${filters === "Deleted" ? "active" : ""}`}
        onClick={() => dispatch(filterTask("Deleted"))}
      >
        Deleted
      </div>
    </div>
  );
};

export default TaskFilter;
