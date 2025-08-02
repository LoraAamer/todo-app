import React, { useState } from "react";
import TodoItem from "./Todo/TodoItem";
import "./App.css";

const App = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task.trim()) {
      setTodos([...todos, { text: task, completed: false }]);
      setTask("");
    }
  };

  const completeTodo = (index) => {
    const updated = [...todos];
    updated[index].completed = true;
    setTodos(updated);
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const activeTodos = todos.filter(todo => !todo.completed);
  const completedTodos = todos.filter(todo => todo.completed);

  return (
    <div className="todo-app">
      <h1>To-Do App</h1>
      <div className="todo-input">
        <input
          type="text"
          placeholder="Add a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <div className="todo-list">
        {activeTodos.map((todo, index) => (
          <TodoItem
            key={index}
            todo={todo}
            onComplete={() => completeTodo(todos.indexOf(todo))}
            onDelete={() => deleteTodo(todos.indexOf(todo))}
          />
        ))}

        {completedTodos.length > 0 && (
          <>
            <h3 className="completed-heading">✅ Completed</h3>
            {completedTodos.map((todo, index) => (
              <TodoItem
                key={index}
                todo={todo}
                onDelete={() => deleteTodo(todos.indexOf(todo))}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default App;
