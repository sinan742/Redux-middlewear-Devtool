import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, addTodo } from "./actions";

function App() {
  const count = useSelector((state) => state.counter.count);
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  const [task, setTask] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>

      <h2>Todos</h2>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button
        onClick={() => {
          if (task.trim()) {
            dispatch(addTodo(task));
            setTask("");
          }
        }}
      >
        Add Task
      </button>

      <ul>
        {todos.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
