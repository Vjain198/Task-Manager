import React, { useState } from "react";
import "../App";
import { useDispatch } from "react-redux";
import { addTask } from "../features/taskSlice";

const TaskInput = () => {
  const [text, setText] = useState("");

  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e.preventDefault;
    dispatch(addTask(text));
    setText("");
  };

  return (
    <div className="task-input-container">
      <input
        type="text"
        value={text}
        placeholder="Enter Your Task"
        onChange={(e) => setText(e.target.value)}
        className="input"
      />
      <button className="button" onClick={handleAdd}>
        Add
      </button>
    </div>
  );
};

export default TaskInput;
