import "./App.css";
import TaskFilter from "./components/TaskFilter";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {
  return (
    <div className="container">
      <h1>Task Management App Using React Redux</h1>
      <TaskInput />
      <TaskFilter />
      <TaskList />
    </div>
  );
}

export default App;
