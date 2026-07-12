import { useState, useEffect, useReducer, useMemo, useCallback } from "react";

export default function Todo() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Todo 1", completed: false },
    { id: 2, text: "Todo 2", completed: false },
    { id: 3, text: "Todo 3", completed: false },
    { id: 4, text: "Todo 4", completed: false },
  ]);
  const [newTodo, setNewTodo] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewTodo(e.target.value);
  };
  const handleClick = () => {
    setTodos([
      ...todos,
      { id: todos.length + 1, text: newTodo, completed: false },
    ]);
    setNewTodo("");
  };

  return (
    <div>
      <h1>Todo List App</h1>
      <input onChange={handleChange} type="text" />
      <button onClick={handleClick}>Add Todo</button>
      <h3>Count:</h3>
      <span>4/ 20 complete</span> &ensp;
      <select name="filter" id="filter">
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="pending">Pending</option>
      </select>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text} &ensp;
            <button>Completed</button> &ensp;{" "}
            <button>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
